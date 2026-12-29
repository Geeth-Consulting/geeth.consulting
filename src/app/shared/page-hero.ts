import { Component, inject, input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Scene } from '../scene/scene';
import type { ShapeName } from '../scene/shapes';

/** The dark banner with the page's heading, on every page except the home page.
    The page's route can name a 3D object for it, as data.scene (see app.routes.ts).
    Elements marked "hero-actions" appear below the heading. */
@Component({
  selector: 'app-page-hero',
  imports: [Scene],
  template: `
    <section class="page-hero">
      <div class="container">
        <div>
          <span class="eyebrow">{{ eyebrow() }}</span>
          <h1>{{ heading() }}</h1>
          <p class="lead">{{ lead() }}</p>
          <ng-content select="[hero-actions]" />
        </div>
      </div>
      @if (scene) {
        <app-scene [shape]="scene" />
      }
    </section>
  `,
})
export class PageHero {
  protected readonly scene: ShapeName | undefined = inject(ActivatedRoute).snapshot.data['scene'];
  readonly eyebrow = input.required<string>();
  readonly heading = input.required<string>();
  readonly lead = input.required<string>();
}
