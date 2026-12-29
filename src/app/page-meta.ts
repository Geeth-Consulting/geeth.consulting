import { DOCUMENT, inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { Service } from './services';
import { SITE } from './site';

/** Sets each page's title, description, canonical address, sharing tags and structured data from its route. */
@Injectable()
export class PageMeta extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  override updateTitle(state: RouterStateSnapshot): void {
    const title = this.buildTitle(state) ?? SITE.brand;
    let route: ActivatedRouteSnapshot = state.root;
    while (route.firstChild) route = route.firstChild;
    const description: string = route.data['description'] ?? '';
    const service: Service | undefined = route.data['service'];
    const path = state.url.split(/[?#]/)[0].replace(/^\/|\/$/g, '');
    const url = path ? `${SITE.url}/${path}/` : `${SITE.url}/`;

    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: SITE.brand });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:image', content: `${SITE.url}/assets/img/share.png` });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.headElement('link', 'canonical', { rel: 'canonical', href: url });
    this.headElement('script', 'structured-data', { type: 'application/ld+json' }).textContent = JSON.stringify(
      service ? this.serviceData(service, url) : this.organization(),
    ).replace(/</g, '\\u003c');
  }

  private headElement(tag: string, id: string, attributes: Record<string, string>): HTMLElement {
    let element = this.document.getElementById(id);
    if (!element) {
      element = this.document.createElement(tag);
      element.id = id;
      this.document.head.appendChild(element);
    }
    for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
    return element;
  }

  private organization() {
    return {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${SITE.url}/#organization`,
      name: SITE.brand,
      legalName: SITE.legalName,
      foundingDate: String(SITE.founded),
      url: `${SITE.url}/`,
      logo: `${SITE.url}/assets/img/logo.png`,
      email: SITE.email,
      telephone: SITE.phone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: SITE.street,
        addressLocality: SITE.city,
        addressRegion: SITE.region,
        postalCode: SITE.postalCode,
        addressCountry: 'US',
      },
    };
  }

  private serviceData(service: Service, url: string) {
    const { '@context': context, ...provider } = this.organization();
    return { '@context': context, '@type': 'Service', name: service.heading, description: service.description, url, provider };
  }
}
