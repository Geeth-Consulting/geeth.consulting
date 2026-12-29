import { CONSULTING } from './consulting';
import { IT_STAFFING } from './it-staffing';
import { Service } from './service';
import { STAFFING } from './staffing';

export type { ItemGroup, Service } from './service';

/** Every service page. Add an entry to one of these lists to add a page. */
export const SERVICES: readonly Service[] = [...STAFFING, ...IT_STAFFING, ...CONSULTING];

export function serviceAt(path: string): Service {
  const service = SERVICES.find((s) => s.path === path);
  if (!service) throw new Error(`No service page at "${path}"`);
  return service;
}
