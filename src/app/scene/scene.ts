import { afterNextRender, Component, DestroyRef, ElementRef, inject, input, viewChild } from '@angular/core';
import type { Frame } from './engine';
import { Moment, play, smooth, viewOf } from './player';
import type { ShapeName } from './shapes';

/** One 3D object, for the banner of a page. It puts itself together, turns, and comes apart as the page scrolls on. */
@Component({
  selector: 'app-scene',
  template: '<canvas #canvas aria-hidden="true"></canvas>',
})
export class Scene {
  readonly shape = input.required<ShapeName>();
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

  constructor() {
    const destroyed = inject(DestroyRef);
    afterNextRender(() => {
      const canvas = this.canvas().nativeElement;
      destroyed.onDestroy(play(canvas, ['scattered', this.shape()], (moment) => this.frame(canvas, moment)));
    });
  }

  private frame(canvas: HTMLCanvasElement, { time, pointerX, pointerY, still }: Moment): Frame {
    const shape = this.shape();
    const view = viewOf(shape);
    if (still) return { ...view, from: shape, to: shape, morph: 0 };
    const box = canvas.getBoundingClientRect();
    const gone = Math.min(1, Math.max(0, -box.top / box.height));
    view.yaw += Math.sin(time * 0.22) * 0.32 + gone * 1.3 + pointerX * 0.16;
    view.pitch += gone * 0.25 + pointerY * 0.07;
    const built = smooth(time / 2.2);
    return { ...view, from: 'scattered', to: shape, morph: built * (1 - 0.6 * smooth((gone - 0.3) / 0.7)) };
  }
}
