import { Component, input } from '@angular/core';

/** The dark banner with the page's heading, on every page except the home page.
    A logo plate placed inside the element appears beside the heading, and
    elements marked "hero-actions" below it. */
@Component({
  selector: 'app-page-hero',
  template: `
    <section class="page-hero">
      <div class="container">
        <div>
          <span class="eyebrow">{{ eyebrow() }}</span>
          <h1>{{ heading() }}</h1>
          <p class="lead">{{ lead() }}</p>
          <ng-content select="[hero-actions]" />
        </div>
        <ng-content />
      </div>
    </section>
  `,
})
export class PageHero {
  readonly eyebrow = input.required<string>();
  readonly heading = input.required<string>();
  readonly lead = input.required<string>();
}
