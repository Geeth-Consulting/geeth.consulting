/** Facts about the company and the site that more than one page uses. Change them here only. */
export const SITE = {
  /** The address search engines should list. */
  url: SITE_URL,
  brand: 'GEETH',
  slogan: 'Business & Technology Consulting',
  legalName: 'Geeth Limited Liability Co.',
  founded: 2024,
  /** Every contact link and the inquiry form use this address. */
  email: 'admin@geeth.consulting',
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
  /** The product's own address, shown as text. */
  site: string;
  /** The website that presents the product, when it is another one than the product itself. */
  website?: string;
  purpose: string;
  description: string;
  features: string[];
  available: boolean;
  /** The product's page on this website. */
  page: string;
  /** Set it once the product's own website works for visitors; the pages then link to it. */
  url?: string;
}

/** The API framework of GEETH IO, as its name appears on every page. */
export const API_FRAMEWORK = 'SchematicGT.js';

/** The product family. Set available to true when a product launches. */
export const PRODUCTS: readonly Product[] = [
  {
    id: 'world',
    name: 'GEETH World',
    site: 'geeth.world',
    purpose: 'Single sign-on (SSO)',
    description: 'One secure sign-in for every app a company runs.',
    features: ['Single sign-on', 'Passkeys and security keys', 'Two-step verification', 'ID verification'],
    available: true,
    page: '/products/geeth-world',
    url: 'https://geeth.world/',
  },
  {
    id: 'design',
    name: 'GEETH Design',
    site: 'studio.geeth.design',
    purpose: 'Design studio',
    description: 'One studio in the browser for print, documents, websites, team boards and house plans in 3D, with an AI partner.',
    features: ['Posters, cards, documents and presentations', 'Websites, landing pages and RSVP pages', 'Team boards, edited live together', 'House plans to scale, in 3D, VR and AR'],
    website: 'https://geeth-design.github.io/geeth.design/',
    available: true,
    page: '/products/geeth-design',
    url: 'https://studio.geeth.design/',
  },
  {
    id: 'ai',
    name: 'GEETH AI',
    site: 'geeth.ai',
    purpose: 'Answers and task automation',
    description: 'One chat with the knowledge of your field. A central Context Switcher sends each task to the agent that knows the subject.',
    features: ['One chat for every subject', 'Context Switcher with specialized node agents', 'Retrieval-augmented generation (RAG)', 'Fine-tuned models'],
    available: false,
    page: '/products/geeth-ai',
  },
  {
    id: 'db',
    name: 'GEETH DB',
    site: 'geethdb.com',
    website: 'https://geethdb.github.io/geethdb.com/',
    purpose: 'Lightweight database',
    description: 'One lightweight engine for SQL, documents, vectors and big data jobs.',
    features: ['SQL and documents (NoSQL)', 'Vector and text search', 'Big data jobs', 'Replicas, clusters and backups'],
    available: false,
    page: '/products/geeth-db',
  },
  {
    id: 'io',
    name: 'GEETH IO',
    site: 'geeth.io',
    purpose: 'Application development',
    description: 'Low-code and no-code application development on one shared code base.',
    features: ['Maya, the guided AI app builder', 'Drag-and-drop development', 'Structure and content held in JSON', `${API_FRAMEWORK}, a schema-first API framework`],
    available: true,
    page: '/products/geeth-io',
  },
  {
    id: 'cloud',
    name: 'GEETH Cloud',
    site: 'geeth.cloud',
    purpose: 'DevOps platform',
    description: 'A central DevOps platform, optimized for maintaining applications built with GEETH IO.',
    features: ['Centralized DevOps', 'Maintenance of GEETH IO applications'],
    available: false,
    page: '/products/geeth-cloud',
  },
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
