import { Routes } from '@angular/router';
import { AboutPage } from './pages/about/about';
import { AccessibilityPage } from './pages/accessibility/accessibility';
import { BenefitsPage } from './pages/benefits/benefits';
import { BLOG, POSTS } from './pages/blog/posts';
import { CareersPage } from './pages/careers/careers';
import { RolePage } from './pages/careers/role';
import { Role, ROLES } from './pages/careers/roles';
import { ContactPage } from './pages/contact/contact';
import { EqualOpportunityPage } from './pages/equal-opportunity/equal-opportunity';
import { FaqPage } from './pages/faq/faq';
import { GeethIoPage } from './pages/geeth-io/geeth-io';
import { HomePage } from './pages/home/home';
import { HowWeWorkPage } from './pages/how-we-work/how-we-work';
import { IndustriesPage } from './pages/industries/industries';
import { MayaPage } from './pages/maya/maya';
import { NotFoundPage } from './pages/not-found/not-found';
import { PrivacyPage } from './pages/privacy/privacy';
import { ProductPage } from './pages/product/product';
import { PRODUCT_PAGES } from './pages/product/product-pages';
import { ProductsPage } from './pages/products/products';
import { ServicePage } from './pages/service/service';
import { SitemapPage } from './pages/sitemap/sitemap';
import { TermsPage } from './pages/terms/terms';
import { TrainingPage } from './pages/training/training';
import { PRODUCT_SCENES, SERVICE_SCENES } from './scene/scenes';
import { SERVICES } from './services';
import type { ServiceDetails } from './services/details';
import { PRODUCTS } from './site';

/** Addresses from earlier versions of the website, and where they lead now. */
const MOVED: Record<string, string> = {
  aboutus: 'about',
  contactus: 'contact',
  crp: 'training',
  profiles: 'careers',
  services: 'staffing',
  'it-applications': 'services/applications',
  network_infrastructure: 'services/network-infrastructure',
  'end-user-services': 'services/end-user-services',
  'digital-and-creative-services': 'services/digital-and-creative',
  'direct-placements-serives': 'staffing/direct-placement',
  'services/direct-placement': 'staffing/direct-placement',
};

/** The first sentence about the job; search results cut off what is longer than about 160 letters. */
function roleDescription(role: Role): string {
  const text = `Open role at GEETH. ${role.summary.split('. ')[0].replace(/\.$/, '')}.`;
  return text.length < 140 ? `${text} Apply by email.` : text;
}

/** The steps and questions of a service. They are long, so they load with the page that shows them. */
async function detailsOf(path: string): Promise<ServiceDetails> {
  const { DETAILS } = await import('./services/details');
  if (!DETAILS[path]) throw new Error(`No entry for "${path}" in services/details.ts`);
  return DETAILS[path];
}

// title and data.description fill the page's <title> and meta tags (see page-meta.ts).
export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    component: HomePage,
    title: 'GEETH Consulting | Business & Technology | Waukesha, WI',
    data: {
      description: 'GEETH connects businesses with experienced professionals and delivers technology solutions: business and technology consulting, recruitment and software engineering.',
    },
  },
  {
    path: 'industries',
    component: IndustriesPage,
    title: 'Industries We Serve | GEETH',
    data: {
      scene: 'skyline',
      description: 'GEETH recruits professionals for information technology, healthcare, engineering, construction, manufacturing, financial services and other industries.',
    },
  },
  {
    path: 'products',
    component: ProductsPage,
    title: 'Software Products | GEETH',
    data: {
      scene: 'logo',
      description: 'GEETH products: GEETH World single sign-on, GEETH Design, GEETH AI, GEETH DB, GEETH IO and GEETH Cloud.',
    },
  },
  {
    path: 'products/geeth-io',
    component: GeethIoPage,
    title: 'GEETH IO, Application Development Platform | GEETH',
    data: {
      scene: 'app',
      description: 'GEETH IO is an application development platform with one shared code base, websites described in JSON, and a schema-first API framework in TypeScript.',
      app: { name: 'GEETH IO', category: 'DeveloperApplication' },
    },
  },
  {
    path: 'products/maya',
    component: MayaPage,
    title: 'Maya, the Guided AI App Builder | GEETH',
    data: {
      scene: 'app',
      description: 'Maya is the application builder of GEETH IO: drag-and-drop development with guided AI, one core code base and schema-first APIs.',
      app: { name: 'Maya', category: 'DeveloperApplication' },
    },
  },
  {
    path: 'about',
    component: AboutPage,
    title: 'About GEETH Consulting | Waukesha, Wisconsin',
    data: {
      scene: 'logo',
      description: 'About GEETH and Geeth LLC, founded in 2024 and based in Waukesha, Wisconsin: business and technology consulting, software development and quality assurance.',
    },
  },
  {
    path: 'how-we-work',
    component: HowWeWorkPage,
    title: 'Our Process | GEETH',
    data: {
      scene: 'stairs',
      description: 'How GEETH works: project development, IT consulting and training, including the Client Consultant Relationship Program (CCRP).',
    },
    resolve: { hiring: () => detailsOf('staffing'), project: () => detailsOf('consulting') },
  },
  {
    path: 'careers',
    component: CareersPage,
    title: 'Careers and Open Jobs | GEETH',
    data: {
      scene: 'stairs',
      description: `GEETH is actively hiring: ${ROLES.length} open roles in application testing, implementation and platform engineering. See the work and apply by email.`,
    },
  },
  ...ROLES.map((role) => ({
    path: `careers/${role.slug}`,
    component: RolePage,
    title: `${role.name} | GEETH Careers`,
    data: { role, scene: 'stairs', description: roleDescription(role) },
  })),
  {
    path: 'training',
    component: TrainingPage,
    title: 'Training and CCRP | GEETH',
    data: {
      scene: 'book',
      description: 'GEETH training and the Client Consultant Relationship Program (CCRP): communication, time management, multitasking, teamwork and group dynamics.',
    },
  },
  {
    path: 'benefits',
    component: BenefitsPage,
    title: 'Employee Benefits | GEETH',
    data: {
      scene: 'house',
      description: 'Benefits at GEETH: medical, dental, vision and life insurance, paid time off, training, CCRP, relocation, financial planning and visa support.',
    },
  },
  {
    path: 'contact',
    component: ContactPage,
    title: 'Contact GEETH Consulting | Waukesha, Wisconsin',
    data: {
      scene: 'logo',
      description: 'Contact GEETH about consulting, software development or our products. Waukesha, Wisconsin, +1 (269) 217-7377.',
    },
  },
  {
    path: 'faq',
    component: FaqPage,
    title: 'Questions and Answers | GEETH',
    data: {
      scene: 'network',
      description: 'Answers about GEETH: ways to hire, industries, technology consulting, GEETH World, Maya, and how to request staff or apply for a job.',
    },
  },
  {
    path: 'terms',
    component: TermsPage,
    title: 'Terms of Service | GEETH',
    data: {
      description: 'GEETH (Geeth LLC) Terms of Service for geeth.consulting and geeth.world, including SMS Terms for text message security codes.',
    },
  },
  {
    path: 'privacy',
    component: PrivacyPage,
    title: 'Privacy Policy | GEETH',
    data: {
      description: 'GEETH (Geeth LLC) Privacy Policy for geeth.consulting and geeth.world, including how mobile numbers are used for SMS security codes.',
    },
  },
  {
    path: 'equal-opportunity',
    component: EqualOpportunityPage,
    title: 'Equal Employment Opportunity | GEETH',
    data: {
      description: 'GEETH is an equal opportunity employer. How we make hiring and placement decisions, and how to request an accommodation.',
    },
  },
  {
    path: 'accessibility',
    component: AccessibilityPage,
    title: 'Accessibility | GEETH',
    data: {
      description: 'How GEETH makes this website accessible on every device and in every theme, and how to tell us about a problem.',
    },
  },
  {
    path: 'sitemap',
    component: SitemapPage,
    title: 'Sitemap | GEETH',
    data: { description: 'Every page of the GEETH website: consulting, technology, industries, products and company information.' },
  },
  ...PRODUCT_PAGES.map((content) => {
    const product = PRODUCTS.find((item) => item.id === content.id)!;
    return {
      path: product.page.slice(1),
      component: ProductPage,
      title: content.title,
      data: { scene: PRODUCT_SCENES[content.id], description: content.description, content, app: product.available ? { name: product.name, category: 'BusinessApplication' } : undefined },
    };
  }),
  ...SERVICES.map((service) => ({
    path: service.path,
    component: ServicePage,
    title: service.title,
    data: { scene: SERVICE_SCENES[service.path], description: service.description, service },
    resolve: { details: () => detailsOf(service.path) },
  })),
  // The articles load only when somebody opens the blog.
  {
    path: 'blog',
    loadComponent: () => import('./pages/blog/blog').then((page) => page.BlogPage),
    title: 'Blog: Software, Data, AI and Hiring | GEETH',
    data: { scene: 'book', description: BLOG.description },
  },
  ...POSTS.map((post) => ({
    path: `blog/${post.slug}`,
    loadComponent: () => import('./pages/blog/article').then((page) => page.ArticlePage),
    title: post.searchTitle,
    data: { scene: post.scene, description: post.description, post },
  })),
  ...Object.entries(MOVED).map(([path, target]) => ({ path, pathMatch: 'full' as const, redirectTo: `/${target}` })),
  // The build turns the first one into 404.html.
  ...['404', '**'].map((path) => ({
    path,
    component: NotFoundPage,
    title: 'Page Not Found | GEETH',
    data: { description: 'There is no page at this address on the GEETH website.', hidden: true },
  })),
];
