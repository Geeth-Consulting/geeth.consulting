import { DOCUMENT, inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { routes } from './app.routes';
import { BLOG, Post, POSTS } from './pages/blog/posts';
import { EDUCATION, HIRING, Role } from './pages/careers/roles';
import { QUESTIONS } from './pages/faq/questions';
import { Service, SERVICES } from './services';
import type { ServiceDetails } from './services/details';
import { PRODUCTS, SITE } from './site';

/** A software product that a page presents, set as data.app on its route. */
export interface AppInfo {
  name: string;
  category: string;
}

/**
 * Sets each page's title, description, canonical address, sharing tags and structured data from its route.
 * Search engines and AI assistants read the structured data (https://schema.org) to learn what a page is about.
 */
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
    const path = state.url.split(/[?#]/)[0].replace(/^\/|\/$/g, '');
    const url = pageUrl(path);

    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'robots', content: route.data['hidden'] ? 'noindex' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' });
    const post = route.data['post'] as Post | undefined;
    const scene = route.data['scene'] as string | undefined;
    const image = scene ? `${SITE.url}/assets/img/scenes/${scene}.jpg` : `${SITE.url}/assets/img/share.png`;
    this.meta.updateTag({ property: 'og:type', content: post ? 'article' : 'website' });
    if (post) this.meta.updateTag({ property: 'article:published_time', content: post.published });
    else this.meta.removeTag("property='article:published_time'");
    this.meta.updateTag({ property: 'og:locale', content: 'en_US' });
    this.meta.updateTag({ property: 'og:site_name', content: SITE.brand });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:image', content: image });
    this.meta.updateTag({ property: 'og:image:width', content: '1200' });
    this.meta.updateTag({ property: 'og:image:height', content: '630' });
    this.meta.updateTag({ property: 'og:image:alt', content: scene ? title : `${SITE.brand}: ${SITE.slogan}` });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.headElement('link', 'canonical', { rel: 'canonical', href: url });

    const graph: object[] = [
      ORGANIZATION,
      WEBSITE,
      { '@type': PAGE_TYPES[path] ?? 'WebPage', '@id': `${url}#page`, url, name: title, description, inLanguage: 'en-US', isPartOf: { '@id': WEBSITE['@id'] }, about: { '@id': ORGANIZATION['@id'] }, primaryImageOfPage: { '@type': 'ImageObject', url: image, width: 1200, height: 630 } },
      ...breadcrumbs(path, url),
      ...subject(path, url, description, route.data),
    ];
    this.headElement('script', 'structured-data', { type: 'application/ld+json' }).textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    }).replace(/</g, '\\u003c');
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
}

/** Pages that search engines know by a more exact name than WebPage. */
const PAGE_TYPES: Record<string, string> = { about: 'AboutPage', contact: 'ContactPage', careers: 'CollectionPage', products: 'CollectionPage', blog: 'CollectionPage', industries: 'CollectionPage' };

const COUNTRY = { '@type': 'Country', name: 'United States' };

const pageUrl = (path: string) => (path ? `${SITE.url}/${path}/` : `${SITE.url}/`);

const ORGANIZATION = {
  '@type': ['Organization', 'EmploymentAgency'],
  '@id': `${SITE.url}/#organization`,
  name: SITE.brand,
  alternateName: 'GEETH Consulting',
  legalName: SITE.legalName,
  slogan: SITE.slogan,
  description: 'Business and technology consulting, recruitment, and software products.',
  foundingDate: String(SITE.founded),
  url: `${SITE.url}/`,
  logo: `${SITE.url}/assets/img/logo.png`,
  image: `${SITE.url}/assets/img/share.png`,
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
  contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: SITE.email, telephone: SITE.phone, areaServed: 'US', availableLanguage: 'English' },
  areaServed: COUNTRY,
  // The products carry the company's name, and have websites of their own.
  brand: PRODUCTS.map((product) => ({ '@type': 'Brand', name: product.name, description: product.description, url: product.website ?? product.url ?? pageUrl(product.page.slice(1)) })),
  knowsAbout: SERVICES.map((service) => service.name),
};

const WEBSITE = {
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  url: `${SITE.url}/`,
  name: SITE.brand,
  alternateName: 'GEETH Consulting',
  inLanguage: 'en-US',
  publisher: { '@id': ORGANIZATION['@id'] },
};

/** The way from the home page to this one, through the pages above it that exist. */
function breadcrumbs(path: string, url: string): object[] {
  if (!path) return [];
  const parts = path.split('/');
  const pages = parts
    .map((_, index) => routes.find((route) => route.path === parts.slice(0, index + 1).join('/') && (route.component || route.loadComponent)))
    .filter((route) => route !== undefined)
    .map((route) => ({ name: (route.data?.['service'] as Service | undefined)?.name ?? (route.data?.['post'] as Post | undefined)?.title ?? String(route.title).split(' | ')[0], path: route.path! }));
  return [
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumbs`,
      itemListElement: [{ name: 'Home', path: '' }, ...pages].map((page, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: page.name,
        item: pageUrl(page.path),
      })),
    },
  ];
}

/** An article, with who wrote it and when. */
function article(post: Post): object {
  const url = pageUrl(`blog/${post.slug}`);
  const publisher = { '@id': ORGANIZATION['@id'] };
  return {
    '@type': 'BlogPosting', '@id': `${url}#article`, headline: post.title, description: post.description, url, mainEntityOfPage: url, articleSection: post.topic,
    datePublished: post.published, dateModified: post.updated ?? post.published, inLanguage: 'en-US', timeRequired: `PT${post.minutes}M`,
    image: `${SITE.url}/assets/img/scenes/${post.scene}.jpg`, author: publisher, publisher,
  };
}

/** Questions with their answers, word for word as the page shows them. */
function questions(url: string, list: readonly { question: string; answer: string }[]): object {
  return {
    '@type': 'FAQPage',
    '@id': `${url}#questions`,
    mainEntity: list.map((item) => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })),
  };
}

/** What the page presents: a service, software, or questions with their answers. */
function subject(path: string, url: string, description: string, data: { [key: string]: unknown }): object[] {
  const provider = { '@id': ORGANIZATION['@id'] };
  const service = data['service'] as Service | undefined;
  if (service) {
    return [
      { '@type': 'Service', '@id': `${url}#service`, name: service.heading, serviceType: service.name, description: service.description, url, provider, areaServed: COUNTRY },
      questions(url, (data['details'] as ServiceDetails).questions),
    ];
  }
  const post = data['post'] as Post | undefined;
  if (post) return [article(post)];
  if (path === 'blog') {
    return [{ '@type': 'Blog', '@id': `${url}#blog`, name: BLOG.title, description: BLOG.description, url, publisher: provider, blogPost: POSTS.map(article) }];
  }
  const app = data['app'] as AppInfo | undefined;
  if (app) {
    return [{ '@type': 'SoftwareApplication', '@id': `${url}#app`, name: app.name, applicationCategory: app.category, operatingSystem: 'Web', description, url, publisher: provider }];
  }
  const role = data['role'] as Role | undefined;
  // Without a true place of work and kind of employment, search engines reject a job (see roles.ts).
  if (role && HIRING.place && HIRING.employment) {
    const list = (items: readonly string[]) => `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;
    return [
      {
        '@type': 'JobPosting',
        '@id': `${url}#job`,
        title: role.name,
        description: `<p>${role.summary}</p>${role.duties.map((duty) => `<p>${duty.title}</p>${list(duty.items)}`).join('')}<p>${role.skills}</p>`,
        skills: role.skills,
        qualifications: `${EDUCATION.intro} ${EDUCATION.paths.join(' ')}`,
        datePosted: HIRING.posted,
        employmentType: HIRING.employment,
        hiringOrganization: provider,
        jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: HIRING.place.city, addressRegion: HIRING.place.region, addressCountry: 'US' } },
        url,
      },
    ];
  }
  if (path === 'products') {
    return PRODUCTS.filter((product) => product.available).map((product) => ({
      '@type': 'SoftwareApplication',
      name: product.name,
      applicationCategory: product.purpose,
      operatingSystem: 'Web',
      description: product.description,
      featureList: product.features,
      url: pageUrl(product.page.slice(1)),
      publisher: provider,
    }));
  }
  if (path === 'faq') {
    return [questions(url, QUESTIONS)];
  }
  return [];
}
