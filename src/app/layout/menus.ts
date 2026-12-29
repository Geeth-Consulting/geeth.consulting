import { ROLES } from '../pages/careers/roles';
import { serviceAt } from '../services';
import { PRODUCTS } from '../site';

export interface MenuLink {
  label: string;
  hint?: string;
  path: string;
  fragment?: string;
}

export interface Menu {
  label: string;
  links: MenuLink[];
}

const service = (path: string): MenuLink => {
  const { name, tagline } = serviceAt(path);
  return { label: name, hint: tagline, path: `/${path}` };
};

/** The main menu, also used by the site map. */
export const MENUS: readonly Menu[] = [
  {
    label: 'Staffing',
    links: ['staffing', 'staffing/contract', 'staffing/contract-to-hire', 'staffing/direct-placement', 'staffing/recruitment', 'staffing/workforce-solutions', 'outsourcing'].map(service),
  },
  {
    label: 'Consulting',
    links: ['consulting', 'consulting/technology', 'consulting/business', 'consulting/management', 'consulting/human-resources', 'consulting/software-engineering', 'consulting/business-analysis', 'consulting/ui-ux'].map(service),
  },
  {
    label: 'Technology',
    links: ['technology/software-development', 'consulting/cloud', 'consulting/artificial-intelligence', 'consulting/data-engineering', 'consulting/database', 'consulting/integration'].map(service),
  },
  {
    label: 'Industries',
    links: [
      { label: 'All industries', hint: 'Where our professionals work', path: '/industries' },
      { label: 'Information Technology', path: '/industries', fragment: 'information-technology' },
      { label: 'Healthcare', path: '/industries', fragment: 'healthcare' },
      { label: 'Engineering', path: '/industries', fragment: 'mechanical-engineering' },
      { label: 'Construction', path: '/industries', fragment: 'construction' },
      { label: 'Manufacturing', path: '/industries', fragment: 'manufacturing' },
      { label: 'Financial Services', path: '/industries', fragment: 'financial-services' },
    ],
  },
  {
    label: 'Products',
    links: [{ label: 'All products', hint: 'The GEETH family', path: '/products' }, ...PRODUCTS.flatMap((p) => {
      const link: MenuLink = { label: p.name, hint: p.available ? p.purpose : `${p.purpose} (coming soon)`, path: p.page };
      return p.id === 'io' ? [link, { label: 'Maya', hint: 'Guided AI app builder', path: '/products/maya' }] : [link];
    })],
  },
  {
    label: 'Company',
    links: [
      { label: 'About us', hint: 'Who we are and what we value', path: '/about' },
      { label: 'Leadership', hint: 'Who is behind GEETH', path: '/about', fragment: 'leadership' },
      { label: 'Our process', hint: 'How we work with you', path: '/how-we-work' },
      { label: 'Careers', hint: `Actively hiring: ${ROLES.length} open roles`, path: '/careers' },
      { label: 'Training and CCRP', hint: 'Skills for consultants', path: '/training' },
      { label: 'Benefits', hint: 'Why consultants choose us', path: '/benefits' },
      { label: 'Blog', hint: 'What we learn while building', path: '/blog' },
      { label: 'Questions and answers', hint: 'Short answers about GEETH', path: '/faq' },
    ],
  },
];

export const LEGAL_LINKS: readonly MenuLink[] = [
  { label: 'Privacy Policy', path: '/privacy' },
  { label: 'Terms of Service', path: '/terms' },
  { label: 'SMS Terms', path: '/terms', fragment: 'sms' },
  { label: 'Equal Employment Opportunity', path: '/equal-opportunity' },
  { label: 'Accessibility', path: '/accessibility' },
  { label: 'Sitemap', path: '/sitemap' },
];
