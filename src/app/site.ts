/** Facts about the company and the site that more than one page uses. Change them here only. */
export const SITE = {
  /** The address search engines should list. */
  url: 'https://geeth.consulting',
  brand: 'GEETH',
  slogan: 'Professional Staffing, Consulting & Technology Solutions',
  legalName: 'Geeth Limited Liability Co.',
  founded: 2024,
  /** Every contact link and the inquiry form use this address. */
  email: 'geeth@geethsoft.com',
  phone: '+1 (269) 217-7377',
  phoneLink: 'tel:+12692177377',
  street: '3810 S Cherokee Way',
  city: 'Milwaukee',
  region: 'WI',
  postalCode: '53221',
} as const;

/** The "Service required" choices of the inquiry form. */
export const INQUIRIES = [
  'Staffing and Recruitment',
  'Business Consulting',
  'Technology Consulting',
  'Software Development',
  'AI and Automation',
  'Cloud and Infrastructure',
  'Product Demonstration',
  'Partnership Inquiry',
  'Other',
] as const;

export type Inquiry = (typeof INQUIRIES)[number];

export interface Product {
  id: string;
  name: string;
  purpose: string;
  description: string;
  available: boolean;
}

/** The product family. Set available to true when a product launches. */
export const PRODUCTS: readonly Product[] = [
  { id: 'world', name: 'GEETH World', purpose: 'Identity and authentication', description: 'One secure sign-in for every app: single sign-on, passkeys, two-step verification and ID verification, at geeth.world.', available: true },
  { id: 'ai', name: 'GEETH AI', purpose: 'Artificial intelligence', description: 'Artificial intelligence products for business.', available: false },
  { id: 'io', name: 'GEETH IO', purpose: 'Low-code and no-code', description: 'Application development with little or no code.', available: false },
  { id: 'db', name: 'GEETH DB', purpose: 'Database management', description: 'A product for managing databases.', available: false },
  { id: 'cli', name: 'GEETH CLI', purpose: 'Software generation', description: 'A command-line tool that generates software.', available: false },
];

export interface Industry {
  id: string;
  name: string;
  roles: string;
}

/** The industries page and menu. */
export const INDUSTRIES: readonly Industry[] = [
  { id: 'information-technology', name: 'Information Technology', roles: 'Software, cloud, data, security, network and support professionals.' },
  { id: 'healthcare', name: 'Healthcare and Medicare-related organizations', roles: 'Technology, data, operations and administrative professionals for healthcare organizations.' },
  { id: 'mechanical-engineering', name: 'Mechanical Engineering', roles: 'Design, analysis and project professionals for mechanical engineering teams.' },
  { id: 'civil-engineering', name: 'Civil Engineering', roles: 'Design, planning and project professionals for civil and infrastructure teams.' },
  { id: 'electrical-engineering', name: 'Electrical Engineering', roles: 'Design, controls and project professionals for electrical engineering teams.' },
  { id: 'construction', name: 'Construction', roles: 'Project management, estimating, scheduling and coordination professionals.' },
  { id: 'architecture', name: 'Architecture', roles: 'Design, drafting, modeling and project coordination professionals.' },
  { id: 'manufacturing', name: 'Manufacturing', roles: 'Production, quality, supply chain, automation and ERP professionals.' },
  { id: 'automotive', name: 'Automotive', roles: 'Engineering, quality, supply chain and software professionals.' },
  { id: 'financial-services', name: 'Banking and Financial Services', roles: 'Technology, analysis, operations and quality assurance professionals.' },
  { id: 'insurance', name: 'Insurance', roles: 'Business analysis, policy and claims systems, data and testing professionals.' },
  { id: 'telecommunications', name: 'Telecommunications', roles: 'Network, voice, software and field support professionals.' },
  { id: 'retail', name: 'Retail and E-commerce', roles: 'E-commerce, point-of-sale, digital and operations professionals.' },
  { id: 'pharmaceuticals', name: 'Pharmaceuticals', roles: 'Data, quality, validation and business systems professionals.' },
];
