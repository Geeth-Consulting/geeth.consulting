import { afterNextRender, Component, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Frame } from '../../scene/engine';
import { Moment, play, smooth, viewOf } from '../../scene/player';
import { PRODUCTS } from '../../site';
import { CHAPTERS } from './chapters';

/**
 * The journey at the top of the home page. The chapters are ordinary text that scrolls by; behind them stands
 * one 3D scene, whose blocks rebuild themselves from one chapter's object into the next.
 */
@Component({
  selector: 'app-flight',
  imports: [RouterLink],
  templateUrl: './flight.html',
})
export class Flight {
  protected readonly chapters = CHAPTERS.map((chapter) => {
    const product = PRODUCTS.find((item) => item.id === chapter.product);
    return { ...chapter, name: product?.name ?? chapter.name, soon: product ? !product.available : false };
  });
  protected readonly current = signal(0);
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    const destroyed = inject(DestroyRef);
    afterNextRender(() => {
      const shapes = [...new Set(CHAPTERS.map((chapter) => chapter.shape))];
      const texts = [...this.host.nativeElement.querySelectorAll<HTMLElement>('.chapter')];
      destroyed.onDestroy(play(this.canvas().nativeElement, ['scattered', ...shapes], (moment) => this.frame(texts, moment)));
    });
  }

  private frame(texts: HTMLElement[], { time, pointerX, pointerY, still }: Moment): Frame {
    // Which two chapters the middle of the screen is between, and how far.
    const middle = innerHeight / 2;
    let index = 0;
    let part = 0;
    for (const [i, text] of texts.entries()) {
      const { top, height } = text.getBoundingClientRect();
      if (top > middle && i > 0) break;
      index = i;
      part = Math.min(1, Math.max(0, (middle - top) / height));
    }
    this.current.set(index);
    const last = CHAPTERS.length - 1;
    const wide = innerWidth > 900;
    const viewAt = (i: number) => {
      const { shape, side } = CHAPTERS[i];
      const view = viewOf(shape, wide ? (side === 'left' ? 0.47 : -0.47) : 0, wide ? 0 : i === 0 ? 0.6 : 0.38);
      // Shapes that are wide themselves stand further back, so that the text beside them stays free.
      const back = shape === 'house' || shape === 'people' || shape === 'globe' ? 1.14 : 1;
      return { ...view, distance: view.distance * (wide ? (i === 0 ? 1.25 : back) : i === 0 ? 1.3 : 1.1) };
    };

    const here = viewAt(index);
    if (still || index === last) {
      return { ...here, yaw: here.yaw + (still ? 0 : (part - 0.5) * 0.7 + pointerX * 0.14), from: CHAPTERS[index].shape, to: CHAPTERS[index].shape, morph: 0 };
    }
    // The object stays while its text is read, and changes during the last part of the chapter.
    const change = smooth((part - 0.62) / 0.38);
    const there = viewAt(index + 1);
    const between = (a: number, b: number) => a + (b - a) * change;
    const view = {
      yaw: between(here.yaw + (part - 0.3) * 0.9, there.yaw - 0.35) + change * (1 - change) * 2.4 + Math.sin(time * 0.3) * 0.06 + pointerX * 0.14,
      pitch: between(here.pitch, there.pitch) + pointerY * 0.06,
      distance: between(here.distance, there.distance) - Math.sin(change * Math.PI) * 1.6,
      x: between(here.x, there.x),
      y: between(here.y, there.y),
    };
    const opening = smooth(time / 2.4);
    if (index === 0 && opening < 1 && change === 0) return { ...view, from: 'scattered', to: CHAPTERS[0].shape, morph: opening };
    return { ...view, from: CHAPTERS[index].shape, to: CHAPTERS[index + 1].shape, morph: change };
  }
}
