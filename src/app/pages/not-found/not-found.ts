import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MENUS } from '../../layout/menus';
import { PageHero } from '../../shared/page-hero';

/** Shown for an address that does not exist. The build saves it as 404.html, which GitHub Pages serves. */
@Component({
  selector: 'app-not-found-page',
  imports: [PageHero, RouterLink],
  template: `
    <app-page-hero eyebrow="Page not found" heading="There is nothing at this address" lead="The page may have moved, or the link may have a typing mistake.">
      <div class="btns" hero-actions><a class="btn primary" routerLink="/">Go to the home page</a><a class="btn ghost" routerLink="/contact">Contact us</a></div>
    </app-page-hero>
    <section class="section">
      <div class="container">
        <div class="section-head"><h2>Try one of these</h2></div>
        <ul class="rows">
          @for (menu of menus; track menu.label) {
            <li><a [routerLink]="menu.links[0].path"><strong>{{ menu.label }}</strong><span>{{ menu.links[0].label }}</span></a></li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class NotFoundPage {
  protected readonly menus = MENUS;
}
