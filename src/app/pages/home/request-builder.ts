import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { INDUSTRIES, Inquiry } from '../../site';

/** What a visitor may need, in their words, and the inquiry it starts. */
const NEEDS: readonly { label: string; service: Inquiry }[] = [
  { label: 'People for our team', service: 'Staffing and Recruitment' },
  { label: 'An application built', service: 'Software Development' },
  { label: 'Advice on technology', service: 'Technology Consulting' },
  { label: 'Advice on our business', service: 'Business Consulting' },
  { label: 'A product demonstration', service: 'Product Demonstration' },
];

/**
 * A short form that opens the inquiry form with its answers filled in. It asks for nothing personal,
 * because the answers travel in the address: /contact/?service=...&industry=...
 */
@Component({
  selector: 'app-request-builder',
  template: `
    <form class="panel form composer" action="contact/" method="get" (submit)="start($event)">
      <h2>Start a request</h2>
      <p>Four quick answers. You add your contact details next.</p>
      <div class="fields">
        <label class="wide">What do you need?
          <select name="service">
            @for (item of needs; track item.label) {
              <option [value]="item.service">{{ item.label }}</option>
            }
          </select>
        </label>
        <label class="wide">Your industry
          <select name="industry">
            <option value="">Choose an industry</option>
            @for (item of industries; track item.id) {
              <option>{{ item.name }}</option>
            }
          </select>
        </label>
        <label>How many people?<input name="people" type="number" min="1" inputmode="numeric" placeholder="For example, 3"></label>
        <label>Start date<input name="start" type="date"></label>
      </div>
      <button class="btn primary" type="submit">Continue</button>
    </form>
  `,
})
export class RequestBuilder {
  private readonly router = inject(Router);
  protected readonly needs = NEEDS;
  protected readonly industries = INDUSTRIES;

  protected start(event: Event): void {
    event.preventDefault();
    const answers = [...new FormData(event.target as HTMLFormElement)].filter(([, value]) => value);
    this.router.navigate(['/contact'], { queryParams: Object.fromEntries(answers) });
  }
}
