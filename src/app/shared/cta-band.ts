import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../site';

/** The "contact us" band at the bottom of most pages. */
@Component({
  selector: 'app-cta-band',
  imports: [RouterLink],
  template: `
    <section class="cta-band">
      <div class="container">
        <div><h2>{{ heading() }}</h2><p>{{ text() }}</p></div>
        <div class="btns" style="margin:0"><a class="btn primary" routerLink="/contact">Contact GEETH</a><a class="btn ghost" [href]="'mailto:' + email">{{ email }}</a></div>
      </div>
    </section>
  `,
})
export class CtaBand {
  readonly heading = input('Let’s talk about your next project');
  readonly text = input('Tell us what you are building or who you need on your team.');
  protected readonly email = SITE.email;
}
