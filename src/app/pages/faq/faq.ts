import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../shared/cta-band';
import { PageHero } from '../../shared/page-hero';
import { QUESTIONS } from './questions';

@Component({
  selector: 'app-faq-page',
  imports: [CtaBand, PageHero, RouterLink],
  template: `
    <app-page-hero eyebrow="Company" heading="Questions and answers" lead="Short answers about GEETH, our services and our products." />
    <section class="section">
      <div class="container questions">
        @for (item of questions; track item.question) {
          <div>
            <h2>{{ item.question }}</h2>
            <div>
              <p>{{ item.answer }}</p>
              <a [routerLink]="item.link.path">{{ item.link.label }}</a>
            </div>
          </div>
        }
      </div>
    </section>
    <app-cta-band heading="Have another question?" text="Write or call. We are glad to help." />
  `,
})
export class FaqPage {
  protected readonly questions = QUESTIONS;
}
