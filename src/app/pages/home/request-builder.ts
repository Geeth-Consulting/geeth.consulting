import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { INDUSTRIES, Inquiry } from '../../site';

/** What a visitor may need, in their words, and the inquiry it starts. */
const NEEDS: readonly { label: string; service: Inquiry }[] = [
  { label: 'people for our team', service: 'Staffing and Recruitment' },
  { label: 'an application built', service: 'Software Development' },
  { label: 'advice on technology', service: 'Technology Consulting' },
  { label: 'advice on our business', service: 'Business Consulting' },
  { label: 'a product demonstration', service: 'Product Demonstration' },
];

/** A sentence the visitor completes. The button opens the inquiry form with both choices filled in. */
@Component({
  selector: 'app-request-builder',
  imports: [RouterLink],
  template: `
    <div class="composer">
      <h2>Tell us what you need</h2>
      <span class="line">We need</span>
      <span class="slot">
        <select #need class="line" aria-label="What you need" (change)="choice.set(+need.value)">
          @for (item of needs; track item.label) {
            <option [value]="$index">{{ item.label }}</option>
          }
        </select>
      </span>
      <span class="line">for a company in</span>
      <span class="slot">
        <select #field class="line" aria-label="Your industry" (change)="industry.set(field.value)">
          @for (item of industries; track item.id) {
            <option [value]="item.name">{{ item.name }}</option>
          }
        </select>
      </span>
      <a class="btn primary" routerLink="/contact" [queryParams]="query()">Start your request</a>
    </div>
  `,
})
export class RequestBuilder {
  protected readonly needs = NEEDS;
  protected readonly industries = INDUSTRIES;
  protected readonly choice = signal(0);
  protected readonly industry = signal(INDUSTRIES[0].name);
  protected readonly query = computed(() => ({ service: NEEDS[this.choice()].service, industry: this.industry() }));
}
