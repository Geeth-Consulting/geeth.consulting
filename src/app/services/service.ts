import { Inquiry } from '../site';
import { IconName } from '@geeth.io/theme';

export interface ItemGroup {
  title: string;
  items: string[];
}

/** One service page. All of them are shown by pages/service. */
export interface Service {
  /** Address without slashes at the ends, such as "staffing/contract". */
  path: string;
  /** Short name and tagline for menus and cards. */
  name: string;
  tagline: string;
  icon: IconName;
  /** Browser title and search description. */
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  lead: string;
  intro: string[];
  /** The side panel: a list and a button that opens the inquiry form. */
  panel: { title: string; items: string[]; button: string };
  inquiry: Inquiry;
  reasons?: { title: string; text: string }[];
  skills?: ItemGroup[];
  technologies?: ItemGroup[];
  /** Pages shown as cards at the bottom. */
  related?: { heading: string; paths: string[] };
}
