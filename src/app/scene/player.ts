import type { Engine, Frame, View } from './engine';
import type { ShapeName } from './shapes';

/** The side from which each shape looks best. */
const BEST: Record<ShapeName, readonly [yaw: number, pitch: number, distance: number]> = {
  app: [0.5, 0.22, 7],
  book: [0.35, 0.62, 7.2],
  cloud: [0.4, 0.14, 7],
  drum: [0.75, 0.5, 6.6],
  globe: [0.3, 0.26, 7.2],
  house: [0.62, 0.42, 7.6],
  logo: [0.28, 0.1, 6.4],
  network: [0.4, 0.2, 7.6],
  people: [0.12, 0.24, 8],
  scattered: [0, 0.1, 7.4],
  skyline: [0.7, 0.5, 7.6],
  stairs: [0.9, 0.3, 7.8],
};

export function viewOf(shape: ShapeName, x = 0, y = 0): View {
  const [yaw, pitch, distance] = BEST[shape];
  return { yaw, pitch, distance, x, y };
}

export const smooth = (t: number) => {
  const n = Math.min(1, Math.max(0, t));
  return n * n * (3 - 2 * n);
};

/** What a scene is told for each picture. */
export interface Moment {
  /** Seconds since the scene started. */
  time: number;
  /** Where the pointer is, from -1 to 1; it moves softly. */
  pointerX: number;
  pointerY: number;
  /** The visitor or the device asks for less motion: show finished shapes only. */
  still: boolean;
}

/**
 * Plays a scene on a canvas: starts the 3D engine when the page is ready, draws only while the canvas
 * is on the screen, follows the visitor's theme, and lowers the quality on devices that are too slow.
 * Without WebGL 2 nothing appears, and the page works the same.
 */
export function play(canvas: HTMLCanvasElement, shapes: readonly ShapeName[], frame: (moment: Moment) => Frame): () => void {
  const stop = new AbortController();
  const lessMotion = matchMedia('(prefers-reduced-motion: reduce)');
  // The visitor can also switch effects off in the theme panel, under Size.
  const isStill = () => lessMotion.matches || document.documentElement.dataset['effects'] === 'off';
  let engine: Engine | undefined;
  let visible = false;
  let waiting = 0;
  let start = 0;
  let last = 0;
  let slow = 0;
  let [pointerX, pointerY, towardX, towardY] = [0, 0, 0, 0];

  const draw = (now: number) => {
    waiting = 0;
    if (!engine || stop.signal.aborted) return;
    start ||= now;
    const passed = now - last;
    last = now;
    // Forty slow pictures in a row, not counting pauses: go on without shadows.
    if (passed < 200) slow = passed > 27 ? slow + 1 : Math.max(0, slow - 2);
    if (slow > 40) engine.fine = false;
    pointerX += (towardX - pointerX) * 0.06;
    pointerY += (towardY - pointerY) * 0.06;
    const still = isStill();
    const time = still ? 0 : (now - start) / 1000;
    engine.draw(frame({ time, pointerX, pointerY, still }), time);
    canvas.classList.add('on');
    if (!still) next();
  };
  const next = () => {
    if (!waiting && visible && engine) waiting = requestAnimationFrame(draw);
  };

  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    next();
  });
  const theme = new MutationObserver(() => {
    engine?.readColors();
    next();
  });
  const begin = async () => {
    if (stop.signal.aborted) return;
    try {
      const { Engine, pause } = await import('./engine');
      if (stop.signal.aborted) return;
      const started = new Engine(canvas);
      stop.signal.addEventListener('abort', () => started.dispose());
      await pause();
      await started.ready();
      if (stop.signal.aborted) return;
      started.readColors();
      for (const shape of shapes.slice(0, 2)) {
        await pause();
        started.shape(shape);
      }
      engine = started;
    } catch {
      return;
    }
    // One shape at a time, so that nothing else has to wait.
    for (const shape of shapes) {
      if (stop.signal.aborted) return;
      engine.shape(shape);
      next();
      await new Promise((resolve) => setTimeout(resolve, 30));
    }
  };

  seen.observe(canvas);
  theme.observe(document.documentElement, { attributeFilter: ['data-theme', 'data-mode', 'data-effects', 'style'] });
  addEventListener('scroll', next, { passive: true, signal: stop.signal });
  addEventListener('resize', next, { signal: stop.signal });
  lessMotion.addEventListener('change', next, { signal: stop.signal });
  addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType !== 'mouse') return;
      towardX = (event.clientX / innerWidth) * 2 - 1;
      towardY = (event.clientY / innerHeight) * 2 - 1;
    },
    { passive: true, signal: stop.signal },
  );
  canvas.addEventListener('webglcontextlost', () => canvas.classList.remove('on'), { signal: stop.signal });
  // The text comes first: the scene waits until the page has loaded and has nothing else to do.
  let idle = 0;
  const soon = () => {
    idle = window.setTimeout(() => ('requestIdleCallback' in globalThis ? requestIdleCallback(begin, { timeout: 1000 }) : begin()), 300);
  };
  if (document.readyState === 'complete') soon();
  else addEventListener('load', soon, { once: true, signal: stop.signal });

  return () => {
    stop.abort();
    seen.disconnect();
    theme.disconnect();
    cancelAnimationFrame(waiting);
    clearTimeout(idle);
  };
}
