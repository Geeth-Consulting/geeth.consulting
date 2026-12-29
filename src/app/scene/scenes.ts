import type { ShapeName } from './shapes';

/** The 3D object in the banner of each service page, by the page's address. */
export const SERVICE_SCENES: Readonly<Record<string, ShapeName>> = {
  staffing: 'people',
  'staffing/contract': 'people',
  'staffing/contract-to-hire': 'stairs',
  'staffing/direct-placement': 'people',
  'staffing/recruitment': 'people',
  'staffing/workforce-solutions': 'people',
  outsourcing: 'globe',
  'services/applications': 'app',
  'services/digital-and-creative': 'house',
  'services/end-user-services': 'people',
  'services/network-infrastructure': 'network',
  consulting: 'skyline',
  'consulting/technology': 'skyline',
  'consulting/software-engineering': 'app',
  'consulting/cloud': 'cloud',
  'consulting/artificial-intelligence': 'network',
  'consulting/data-engineering': 'drum',
  'consulting/database': 'drum',
  'consulting/integration': 'network',
  'consulting/business-analysis': 'book',
  'consulting/ui-ux': 'app',
  'consulting/business': 'skyline',
  'consulting/management': 'stairs',
  'consulting/human-resources': 'people',
  'technology/software-development': 'app',
};

/** The same for the products, by their ids in site.ts. */
export const PRODUCT_SCENES: Readonly<Record<string, ShapeName>> = { world: 'globe', design: 'house', ai: 'network', db: 'drum', cloud: 'cloud' };
