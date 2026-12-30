import { Component, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmailLink } from '../../shared/email-link';
import { Icon } from '../../shared/icon';
import { PageHero } from '../../shared/page-hero';
import { INDUSTRIES, INQUIRIES, SITE } from '../../site';

@Component({
  selector: 'app-contact-page',
  imports: [EmailLink, Icon, PageHero, RouterLink],
  templateUrl: './contact.html',
})
export class ContactPage {
  /** From the address, as in /contact/?service=Business%20Consulting. Preselects the service. */
  readonly service = input<string>();
  /** The same for the industry, as in ?industry=Insurance. */
  readonly industry = input<string>();
  readonly people = input<string>();
  readonly start = input<string>();

  protected readonly site = SITE;
  protected readonly map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${SITE.street}, ${SITE.city}, ${SITE.region} ${SITE.postalCode}, USA`)}`;
  protected readonly inquiries = INQUIRIES;
  protected readonly industries = INDUSTRIES;
  /** The prepared email, offered as a link in case the email app did not open. */
  protected readonly mailto = signal<string | null>(null);
  private message = '';
  protected readonly copied = signal(false);

  /**
   * The site has no server, so the form writes an email in the visitor's own email app.
   * The visitor sees it and sends it; nothing is stored or sent from here.
   */
  protected prepareEmail(event: Event): void {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const lines: string[] = [];
    for (const [label, value] of new FormData(form)) {
      const text = String(value).trim();
      if (text) lines.push(`${label}: ${text}`);
    }
    const service = (form.elements.namedItem('Service required') as HTMLSelectElement).value;
    const subject = encodeURIComponent(`Website inquiry: ${service}`);
    this.message = lines.join('\r\n');
    this.copied.set(false);
    const body = encodeURIComponent(this.message);
    const mailto = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
    this.mailto.set(mailto);
    window.location.href = mailto;
  }

  /** For visitors who read their email in the browser, where the link above may open nothing. */
  protected async copy(): Promise<void> {
    await navigator.clipboard.writeText(this.message);
    this.copied.set(true);
  }
}
