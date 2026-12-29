import { Routes } from '@angular/router';
import { AboutPage } from './pages/about/about';
import { AccessibilityPage } from './pages/accessibility/accessibility';
import { BenefitsPage } from './pages/benefits/benefits';
import { CareersPage } from './pages/careers/careers';
import { ContactPage } from './pages/contact/contact';
import { EqualOpportunityPage } from './pages/equal-opportunity/equal-opportunity';
import { HomePage } from './pages/home/home';
import { HowWeWorkPage } from './pages/how-we-work/how-we-work';
import { IndustriesPage } from './pages/industries/industries';
import { PrivacyPage } from './pages/privacy/privacy';
import { ProductsPage } from './pages/products/products';
import { ServicePage } from './pages/service/service';
import { SitemapPage } from './pages/sitemap/sitemap';
import { TermsPage } from './pages/terms/terms';
import { TrainingPage } from './pages/training/training';
import { SERVICES } from './services';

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

// title and data.description fill the page's <title> and meta tags (see page-meta.ts).
export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    component: HomePage,
    title: 'GEETH | Professional Staffing & Technology Consulting',
    data: {
      description: 'GEETH connects businesses with experienced professionals and delivers technology solutions: staffing, recruitment, consulting and software engineering.',
    },
  },
  {
    path: 'industries',
    component: IndustriesPage,
    title: 'Industries We Serve | GEETH',
    data: {
      description: 'GEETH recruits professionals for information technology, healthcare, engineering, construction, manufacturing, financial services and other industries.',
    },
  },
  {
    path: 'products',
    component: ProductsPage,
    title: 'Products and GEETH World | GEETH',
    data: {
      description: 'GEETH products, including GEETH World (geeth.world): single sign-on, passkeys, two-step verification, text message security codes and ID verification.',
    },
  },
  {
    path: 'about',
    component: AboutPage,
    title: 'About Us | GEETH',
    data: {
      description: 'About GEETH and Geeth LLC, founded in 2024 in Milwaukee, Wisconsin: staffing, business and technology consulting, software development and quality assurance.',
    },
  },
  {
    path: 'how-we-work',
    component: HowWeWorkPage,
    title: 'Our Process | GEETH',
    data: {
      description: 'How GEETH works: project development, IT consulting and training, including the Client Consultant Relationship Program (CCRP).',
    },
  },
  {
    path: 'careers',
    component: CareersPage,
    title: 'Careers | GEETH',
    data: {
      description: 'Find opportunities with GEETH: contract, contract-to-hire and permanent positions. Send us your resume.',
    },
  },
  {
    path: 'training',
    component: TrainingPage,
    title: 'Training and CCRP | GEETH',
    data: {
      description: 'GEETH training and the Client Consultant Relationship Program (CCRP): communication, time management, multitasking, teamwork and group dynamics.',
    },
  },
  {
    path: 'benefits',
    component: BenefitsPage,
    title: 'Benefits | GEETH',
    data: {
      description: 'Benefits at GEETH: medical, dental, vision and life insurance, paid time off, training, CCRP, relocation, financial planning and visa support.',
    },
  },
  {
    path: 'contact',
    component: ContactPage,
    title: 'Contact GEETH',
    data: {
      description: 'Contact GEETH about staffing, consulting, software development or our products. Milwaukee, Wisconsin, +1 (269) 217-7377.',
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
      description: 'How GEETH makes this website accessible, and how to tell us about a problem.',
    },
  },
  {
    path: 'sitemap',
    component: SitemapPage,
    title: 'Sitemap | GEETH',
    data: { description: 'Every page of the GEETH website.' },
  },
  ...SERVICES.map((service) => ({
    path: service.path,
    component: ServicePage,
    title: service.title,
    data: { description: service.description, service },
  })),
  ...Object.entries(MOVED).map(([path, target]) => ({ path, pathMatch: 'full' as const, redirectTo: `/${target}` })),
  { path: '**', redirectTo: '' },
];
