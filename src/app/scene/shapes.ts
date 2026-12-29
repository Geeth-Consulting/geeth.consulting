import { LOGO_MASK } from './logo-mask';

/** How many blocks every shape is made of. The same ones become the next shape. */
export const COUNT = 5000;
/** Numbers per block: position (3), tone, size (3), turn as a quaternion (4). */
export const STRIDE = 11;

/** Which color a block takes: the main one, the second one, one close to the background, or one that glows. */
const MAIN = 0;
const SECOND = 1;
const QUIET = 2;
const GLOW = 3;

type Turn = readonly [number, number, number, number];
const UPRIGHT: Turn = [0, 0, 0, 1];
const around = (y: number): Turn => [0, Math.sin(y / 2), 0, Math.cos(y / 2)];
const tilted = (z: number): Turn => [0, 0, Math.sin(z / 2), Math.cos(z / 2)];

/** Turns a block so that its z axis points along the unit vector (x, y, z). */
function facing(x: number, y: number, z: number): Turn {
  if (z < -0.999) return [0, 1, 0, 0];
  const w = 1 + z;
  const length = Math.hypot(y, x, w);
  return [-y / length, x / length, 0, w / length];
}

/** The same "random" numbers on every visit. */
function dice(seed: number): () => number {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

class Blocks {
  readonly list: number[][] = [];
  readonly random = dice(7);

  add(x: number, y: number, z: number, width: number, height: number, depth: number, tone = MAIN, turn: Turn = UPRIGHT): void {
    this.list.push([x, y, z, tone, width, height, depth, ...turn]);
  }

  /** The finished numbers. Left-over blocks become a little dust around the shape, and the rest hide inside it. */
  pack(): Float32Array {
    const { list, random } = this;
    const visible = list.length;
    if (visible > COUNT) throw new Error(`${visible} blocks are too many`);
    let dust = 170;
    while (list.length < COUNT) {
      if (dust-- > 0) {
        const angle = random() * Math.PI * 2;
        const away = 2.3 + random() * 2.6;
        const size = 0.012 + random() * 0.03;
        this.add(Math.cos(angle) * away, (random() - 0.45) * 3.4, Math.sin(angle) * away, size, size, size, random() < 0.3 ? GLOW : QUIET);
      } else {
        const [x, y, z] = list[Math.floor(random() * visible)];
        this.add(x, y, z, 0, 0, 0);
      }
    }
    // From the ground up, so that a shape is built the way things are built.
    list.sort((a, b) => a[1] - b[1]);
    return new Float32Array(list.flat());
  }
}

/** Points spread evenly over a ball. */
function* ball(count: number): Generator<[number, number, number]> {
  for (let i = 0; i < count; i++) {
    const y = 1 - (2 * (i + 0.5)) / count;
    const ring = Math.sqrt(1 - y * y);
    const angle = i * 2.399963;
    yield [Math.cos(angle) * ring, y, Math.sin(angle) * ring];
  }
}

function logo(b: Blocks): void {
  const { width, height, bits } = LOGO_MASK;
  const bytes = atob(bits);
  const cell = 4.3 / width;
  for (let i = 0; i < width * height; i++) {
    if (!((bytes.charCodeAt(i >> 3) >> (i & 7)) & 1)) continue;
    const column = i % width;
    const row = Math.floor(i / width);
    const depth = 0.42 + 0.05 * Math.sin(column * 0.12) * Math.cos(row * 0.16) + b.random() * 0.012;
    b.add((column - width / 2) * cell, (height / 2 - row) * cell, 0, cell * 1.12, cell * 1.12, depth, column < 34 || column > 115 ? SECOND : MAIN);
  }
}

function person(b: Blocks, x: number, y: number, z: number, turn: number, tone: number): void {
  const s = 0.6;
  const sin = Math.sin(turn);
  const cos = Math.cos(turn);
  const q = around(turn);
  const put = (px: number, py: number, pz: number, w: number, h: number, d: number) =>
    b.add(x + (px * cos + pz * sin) * s, y + py * s, z + (pz * cos - px * sin) * s, w * s, h * s, d * s, tone, q);
  // The head, the body, then arms and legs.
  for (let i = -1; i <= 1; i++) {
    for (let j = -1; j <= 1; j++) {
      for (let k = -1; k <= 1; k++) if (Math.abs(i * j * k) !== 1) put(i * 0.082, 1.02 + j * 0.092, k * 0.082, 0.08, 0.09, 0.08);
    }
  }
  for (let level = 0; level < 5; level++) {
    for (let i = 0; i < 4; i++) {
      for (let k = 0; k < 2; k++) put((i - 1.5) * (0.075 + level * 0.009), 0.42 + level * 0.092, (k - 0.5) * 0.1, 0.073 + level * 0.009, 0.088, 0.096);
    }
  }
  for (const side of [-1, 1]) {
    for (let level = 0; level < 4; level++) put(side * 0.245, 0.76 - level * 0.1, 0, 0.07, 0.096, 0.09);
    for (let level = 0; level < 4; level++) put(side * 0.085, 0.05 + level * 0.095, 0, 0.12, 0.091, 0.13);
  }
}

function people(b: Blocks): void {
  const team = new Set([3, 10, 18, 27, 34, 44, 50]);
  let index = 0;
  for (let row = 0; row < 5; row++) {
    const seats = 7 + row * 2;
    const away = 1.5 + row * 0.55;
    for (let seat = 0; seat < seats; seat++, index++) {
      const angle = ((seat + 0.5) / seats - 0.5) * 2.1;
      const chosen = team.has(index);
      person(b, Math.sin(angle) * away * 1.12, -1.15 + row * 0.24 + (chosen ? 0.1 : 0), 1.9 - Math.cos(angle) * away, -angle, chosen ? GLOW : (index * 7) % 5 === 0 ? SECOND : MAIN);
    }
  }
}

function skyline(b: Blocks): void {
  const n = 46;
  const cell = 0.082;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (i % 8 === 7 || j % 8 === 7) continue; // the streets
      const x = (i - n / 2) * cell;
      const z = (j - n / 2) * cell;
      const away = Math.hypot(x, z);
      if (away > 1.9) continue;
      const block = Math.sin(Math.floor(i / 8) * 12.9 + Math.floor(j / 8) * 78.2) * 0.5 + 0.5;
      const height = 0.06 + Math.max(0, 1 - away / 2) ** 1.6 * (0.7 + block * 1.5) * (0.55 + b.random() * 0.6);
      b.add(x, -1.15 + height / 2, z, cell * 0.9, height, cell * 0.9, b.random() < 0.05 ? GLOW : block > 0.62 ? SECOND : MAIN);
    }
  }
  for (let i = -13; i < 13; i++) {
    for (let j = -13; j < 13; j++) if (Math.hypot(i + 0.5, j + 0.5) < 13.4) b.add((i + 0.5) * 0.16, -1.2, (j + 0.5) * 0.16, 0.155, 0.05, 0.155, QUIET);
  }
}

function globe(b: Blocks): void {
  for (const [x, y, z] of ball(2900)) {
    const land = Math.sin(x * 3.1 + 1) * Math.cos(y * 3.7) + Math.sin(z * 4.3 + y * 2.1) * 0.7 + Math.cos(x * 6.1 - z * 5.3) * 0.35 > 0.28;
    const away = land ? 1.2 : 1.13;
    b.add(x * away, y * away, z * away, 0.064, 0.064, land ? 0.13 : 0.05, land ? MAIN : QUIET, facing(x, y, z));
  }
  // The path around it, and the apps that share one sign-in.
  const path = (angle: number): [number, number, number] => [Math.cos(angle) * 1.95, Math.sin(angle) * 0.585, Math.sin(angle) * 1.95];
  for (let i = 0; i < 260; i++) b.add(...path((i / 260) * Math.PI * 2), 0.022, 0.022, 0.022, SECOND);
  for (let tile = 0; tile < 8; tile++) {
    const [x, y, z] = path((tile / 8) * Math.PI * 2);
    for (let i = 0; i < 5; i++) {
      for (let j = 0; j < 5; j++) if (!(i % 4 === 0 && j % 4 === 0)) b.add(x + (i - 2) * 0.07, y + (j - 2) * 0.07, z, 0.068, 0.068, 0.09, tile % 2 ? SECOND : GLOW);
    }
  }
}

function house(b: Blocks): void {
  const ground = -1.05;
  const w = 1.5;
  const d = 1.05;
  const brick = 0.1;
  const rows = 9;
  for (let i = -14; i < 14; i++) {
    for (let j = -11; j < 11; j++) if (Math.hypot((i + 0.5) / 14, (j + 0.5) / 11) < 1.05) b.add((i + 0.5) * 0.16, ground - 0.09, (j + 0.5) * 0.16, 0.155, 0.05, 0.155, QUIET);
  }
  for (let i = 0; i < 30; i++) {
    for (let j = 0; j < 21; j++) b.add(-w + (i + 0.5) * brick, ground - 0.03, -d + (j + 0.5) * brick, 0.096, 0.05, 0.096, SECOND);
  }
  /** A wall between two points. A hole is [from, to, lowest row, highest row]; windows glow, doors stay open. */
  const wall = (x1: number, z1: number, x2: number, z2: number, holes: number[][], tall = rows) => {
    const count = Math.round(Math.hypot(x2 - x1, z2 - z1) / brick);
    const along = Math.abs(x2 - x1) > 0.01;
    for (let level = 0; level < tall; level++) {
      for (let i = 0; i < count; i++) {
        const t = (i + 0.5) / count;
        const hole = holes.find(([from, to, low, high]) => i >= from && i < to && level >= low && level < high);
        const x = x1 + (x2 - x1) * t;
        const z = z1 + (z2 - z1) * t;
        const y = ground + 0.05 + level * 0.1;
        if (!hole) b.add(x, y, z, along ? 0.097 : 0.09, 0.097, along ? 0.09 : 0.097, MAIN);
        else if (hole[2] > 0) b.add(x, y, z, along ? 0.1 : 0.02, 0.1, along ? 0.02 : 0.1, GLOW);
      }
    }
  };
  wall(-w, d, w, d, [[4, 10, 3, 7], [13, 17, 0, 7], [20, 26, 3, 7]]);
  wall(-w, -d, w, -d, [[5, 12, 3, 7], [18, 25, 3, 7]]);
  wall(-w, -d, -w, d, [[6, 14, 3, 7]]);
  wall(w, -d, w, d, [[6, 14, 3, 7]]);
  wall(-0.3, -d, -0.3, 0.35, [[9, 13, 0, 6]], 8);
  wall(-0.3, 0.05, w, 0.05, [[4, 8, 0, 6]], 8);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 5; j++) b.add(-1.15 + i * 0.08, ground + 0.12, -0.75 + j * 0.1, 0.078, 0.18, 0.097, SECOND);
  // The roof is lifted off, to look inside.
  const reach = d + 0.18;
  const slope = Math.atan2(0.72, reach);
  const tile = 0.105;
  const long = Math.hypot(0.72, reach);
  const lift = ground + rows * 0.1 + 0.42;
  for (const side of [-1, 1]) {
    const turn: Turn = [Math.sin((side * slope) / 2), 0, 0, Math.cos((side * slope) / 2)];
    for (let i = 0; i < 32; i++) {
      for (let j = 0; j < Math.floor(long / tile); j++) {
        const t = ((j + 0.5) * tile) / long;
        b.add((i - 15.5) * tile, lift + 0.72 * (1 - t), side * reach * t, tile * 0.95, 0.045, tile * 0.95, SECOND, turn);
      }
    }
  }
  for (const [x, z, s] of [[-1.95, 1.05, 1], [1.95, -0.9, 1.25], [1.9, 1.15, 0.8]]) {
    for (let level = 0; level < 4; level++) b.add(x, ground + level * 0.09 * s, z, 0.05, 0.09 * s, 0.05, SECOND);
    for (const [px, py, pz] of ball(70)) b.add(x + px * 0.24 * s, ground + (0.55 + py * 0.27) * s, z + pz * 0.24 * s, 0.085 * s, 0.085 * s, 0.085 * s, MAIN, facing(px, py, pz));
  }
}

/** Three stacked disks with an opening: the drum of a database that is also the letter G. */
function drum(b: Blocks): void {
  const step = 0.082;
  for (let disk = 0; disk < 3; disk++) {
    const y = (disk - 1) * 0.68;
    for (let ring = 4; ring < 17; ring++) {
      const away = ring * step;
      const count = Math.round((Math.PI * 2 * away) / step);
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2;
        if (ring > 6 && angle > 0.12 && angle < 0.95) continue;
        const edge = ring === 16;
        const height = edge ? 0.5 : 0.42 + 0.05 * Math.sin(ring * 2.4 + disk);
        b.add(Math.cos(angle) * away, y, -Math.sin(angle) * away, step * 0.93, height, step * 0.93, !edge && ring % 4 === 0 ? SECOND : MAIN, around(angle));
      }
    }
    for (let i = 0; i < 17; i++) for (const side of [-0.5, 0.5]) b.add(i * step, y + 0.02, side * step, step * 0.95, 0.56, step * 0.95, GLOW);
  }
}

/** The schema, the JSON and the screen, one behind the other. */
function app(b: Blocks): void {
  const tile = 0.098;
  const columns = 27;
  const rows = 19;
  /** The lines of code: where each one starts and ends. */
  const lines = [[1, 9], [3, 15], [3, 12], [3, 17], [3, 10], [1, 2], [], [1, 12], [3, 18], [3, 14], [1, 2]];
  for (let panel = 0; panel < 3; panel++) {
    const shift = (panel - 1) * 0.62;
    for (let i = 0; i < columns; i++) {
      for (let j = 0; j < rows; j++) {
        let tone = QUIET;
        let depth = 0.05;
        const right = i > 13 && i < 25;
        if (j === 0) {
          tone = i > 0 && i < 4 ? GLOW : SECOND;
        } else if (panel < 2) {
          const line = j % 2 === 0 && j < 18 ? lines[(j / 2 - 1 + panel * 4) % lines.length] : [];
          if (line.length && i >= line[0] + panel && i < line[1] + panel * 3) [tone, depth] = [i < line[0] + 4 ? SECOND : MAIN, 0.1];
        } else if (i > 1 && i < 12 && j > 2 && j < 16) {
          [tone, depth] = [SECOND, 0.1 + 0.06 * Math.sin(i * 0.7) * Math.cos(j * 0.6)];
        } else if (right && (j === 3 || j === 4)) {
          [tone, depth] = [MAIN, 0.12];
        } else if (right && (j === 7 || j === 10)) {
          [tone, depth] = [MAIN, 0.08];
        } else if (i > 13 && i < 20 && j > 12 && j < 16) {
          [tone, depth] = [GLOW, 0.18];
        }
        b.add((i - columns / 2 + 0.5) * tile + shift * 0.75, (rows / 2 - j - 0.5) * tile - shift * 0.25, shift * 1.35 + depth / 2, tile * 0.95, tile * 0.95, depth, tone);
      }
    }
  }
}

/** One chat in the middle, and the specialists it can ask. */
function network(b: Blocks): void {
  for (const [x, y, z] of ball(620)) b.add(x * 0.56, y * 0.56, z * 0.56, 0.062, 0.062, 0.1, GLOW, facing(x, y, z));
  let node = 0;
  for (const [x, y, z] of ball(12)) {
    const away = 1.55 + (node % 3) * 0.16;
    const size = 0.2 + (node % 4) * 0.035;
    for (const [px, py, pz] of ball(170)) {
      b.add(x * away + px * size, y * away * 0.86 + py * size, z * away + pz * size, 0.043, 0.043, 0.07, node % 3 ? MAIN : SECOND, facing(px, py, pz));
    }
    for (let i = 0; i < 15; i++) {
      const t = 0.62 + (i / 15) * (away - size - 0.64);
      b.add(x * t, y * t * 0.86, z * t, 0.026, 0.026, 0.045, SECOND, facing(x, y, z));
    }
    node++;
  }
}

function cloud(b: Blocks): void {
  const puffs = [[0, 0.35, 0, 0.78], [-0.85, 0.1, 0.05, 0.56], [0.85, 0.14, 0, 0.6], [-0.4, 0.55, -0.1, 0.5], [0.42, 0.62, 0.05, 0.52], [0.1, 0.02, 0.35, 0.55]];
  const cell = 0.088;
  const inside = (x: number, y: number, z: number) => y > -0.24 && puffs.some(([px, py, pz, r]) => Math.hypot(x - px, y - py, z - pz) < r);
  const hidden = (x: number, y: number, z: number) =>
    inside(x + cell, y, z) && inside(x - cell, y, z) && inside(x, y + cell, z) && inside(x, y - cell, z) && inside(x, y, z + cell) && inside(x, y, z - cell);
  for (let x = -1.6; x < 1.6; x += cell) {
    for (let y = -0.24; y < 1.3; y += cell) {
      for (let z = -1; z < 1.1; z += cell) if (inside(x, y, z) && !hidden(x, y, z)) b.add(x, y, z, cell * 0.92, cell * 0.92, cell * 0.92, y < -0.1 ? SECOND : MAIN);
    }
  }
  // The applications that it carries.
  for (let rack = 0; rack < 5; rack++) {
    const x = (rack - 2) * 0.56;
    for (let level = 0; level < 4; level++) {
      for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) b.add(x + (i - 1.5) * 0.09, -1.15 + level * 0.12, (k - 1) * 0.1, 0.086, 0.09, 0.096, i === 3 && k === 2 ? GLOW : SECOND);
    }
    for (let i = 0; i < 6; i++) b.add(x, -0.62 + i * 0.065, 0, 0.022, 0.034, 0.022, GLOW);
  }
}

function book(b: Blocks): void {
  const columns = 24;
  const rows = 30;
  const tile = 0.072;
  for (const side of [-1, 1]) {
    for (let i = 0; i < columns; i++) {
      const t = (i + 0.5) / columns;
      const y = -0.55 + 0.42 * Math.sin(t * 2.3) * (1 - t * 0.35);
      const slope = (side * 0.42 * (2.3 * Math.cos(t * 2.3) * (1 - t * 0.35) - 0.35 * Math.sin(t * 2.3))) / (columns * tile);
      for (let j = 0; j < rows; j++) {
        const edge = i < 2 || i > columns - 4 || j < 3 || j > rows - 4;
        const picture = side > 0 && j < 14 && !edge;
        const line = !edge && !picture && j % 3 === 0 && !(j % 9 === 6 && i > columns * 0.6);
        const raised = line || picture;
        const tone = picture ? (Math.hypot(i - 12, j - 8) < 4 ? GLOW : SECOND) : line ? SECOND : MAIN;
        b.add(side * (i + 0.5) * tile, y + (raised ? 0.02 : 0), (j - rows / 2) * tile * 1.02, tile * 0.95, raised ? 0.075 : 0.04, tile * (line ? 0.7 : 0.95), tone, tilted(Math.atan(slope)));
      }
    }
    for (let i = 0; i < 13; i++) for (let j = 0; j < 17; j++) b.add(side * (i + 0.5) * 0.14, -0.78, (j - 8) * 0.137, 0.135, 0.06, 0.132, QUIET);
  }
  // Letters that rise from the page.
  for (let i = 0; i < 90; i++) {
    const t = b.random();
    const angle = b.random() * 6.28;
    b.add(Math.cos(angle) * t * 0.9, -0.1 + t * 1.7, Math.sin(angle) * t * 0.7, 0.05, 0.05, 0.05, i % 3 ? MAIN : GLOW, around(angle));
  }
}

function stairs(b: Blocks): void {
  for (let step = 0; step < 44; step++) {
    const angle = step * 0.235;
    for (let i = 0; i < 11; i++) {
      for (const side of [-1, 0, 1]) {
        const away = 0.3 + i * 0.105;
        const spread = angle + side * 0.076;
        b.add(Math.cos(spread) * away, -1.2 + step * 0.052, -Math.sin(spread) * away, 0.1, 0.05, 0.072 * away, i === 10 ? GLOW : step % 6 === 0 ? SECOND : MAIN, around(spread));
      }
    }
  }
  for (let level = 0; level < 46; level++) {
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      b.add(Math.cos(angle) * 0.17, -1.2 + level * 0.054, Math.sin(angle) * 0.17, 0.12, 0.05, 0.12, SECOND, around(-angle));
    }
  }
  for (const step of [6, 15, 24, 33, 42]) {
    const angle = step * 0.235;
    person(b, Math.cos(angle) * 1.05, -1.18 + step * 0.052, -Math.sin(angle) * 1.05, angle, step === 42 ? GLOW : MAIN);
  }
}

/** Everything in the air, before the first shape. */
function scattered(b: Blocks): void {
  for (const [x, y, z] of ball(COUNT)) {
    const away = 2.2 + b.random() * 3.4;
    const size = 0.02 + b.random() * 0.05;
    b.add(x * away, y * away * 0.8, z * away, size, size, size, Math.floor(b.random() * 4), facing(x, y, z));
  }
}

const SHAPES = { app, book, cloud, drum, globe, house, logo, network, people, scattered, skyline, stairs };
export type ShapeName = keyof typeof SHAPES;

export function buildShape(name: ShapeName): Float32Array {
  const blocks = new Blocks();
  SHAPES[name](blocks);
  return blocks.pack();
}
