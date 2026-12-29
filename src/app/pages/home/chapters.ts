import type { ShapeName } from '../../scene/shapes';

export interface Chapter {
  id: string;
  /** Its name in the index at the side. For a product, the name comes from site.ts. */
  name: string;
  /** The id of a product in site.ts; the page then says by itself whether it is available. */
  product?: string;
  /** What the blocks build, and on which side of it the text stands. */
  shape: ShapeName;
  side: 'left' | 'right';
  heading: string;
  text: string;
  links: { label: string; path: string }[];
}

/** The journey down the home page. The first one is the opening, with the page's heading. */
export const CHAPTERS: readonly Chapter[] = [
  {
    id: 'start',
    name: 'GEETH',
    shape: 'logo',
    side: 'left',
    heading: 'Business & Technology Consulting',
    text: 'GEETH finds the people, gives the advice and builds the software that companies run on. Scroll, and see what the same 5,000 blocks can become.',
    links: [
      { label: 'Hire Talent', path: '/staffing' },
      { label: 'Explore Consulting Services', path: '/consulting' },
      { label: 'Find Opportunities', path: '/careers' },
      { label: 'Contact Us', path: '/contact' },
    ],
  },
  {
    id: 'people',
    name: 'People',
    shape: 'people',
    side: 'left',
    heading: 'The right people stand out',
    text: 'We recruit, screen and place professionals for contract, contract-to-hire and permanent positions, in information technology and 13 other industries.',
    links: [
      { label: 'See the ways to hire', path: '/staffing' },
      { label: 'Browse open roles', path: '/careers' },
    ],
  },
  {
    id: 'consulting',
    name: 'Consulting',
    shape: 'skyline',
    side: 'right',
    heading: 'Plans that get built',
    text: 'Technology, business, management and human resources consulting, from the first question to software in daily use. We advise on what we also know how to build.',
    links: [
      { label: 'Explore consulting', path: '/consulting' },
      { label: 'See how we work', path: '/how-we-work' },
    ],
  },
  {
    id: 'world',
    name: 'GEETH World',
    product: 'world',
    shape: 'globe',
    side: 'left',
    heading: 'One sign-in goes around the world',
    text: 'People sign in once and move between all of a company’s apps, with passkeys, security keys and two-step verification. Signing out of one app signs out of all of them.',
    links: [{ label: 'Meet GEETH World', path: '/products/geeth-world' }],
  },
  {
    id: 'design',
    name: 'GEETH Design',
    product: 'design',
    shape: 'house',
    side: 'right',
    heading: 'Draw the house, then walk through it',
    text: 'One studio in the browser for posters, documents, websites, team boards and drawings exact enough to build from, with an AI partner and the people you work with.',
    links: [{ label: 'Meet GEETH Design', path: '/products/geeth-design' }],
  },
  {
    id: 'db',
    name: 'GEETH DB',
    product: 'db',
    shape: 'drum',
    side: 'left',
    heading: 'Every kind of data in one place',
    text: 'Tables, documents, vectors and big data jobs in a single engine that we wrote ourselves. What it confirms is on the drive, and what you store comes back exactly.',
    links: [{ label: 'Meet GEETH DB', path: '/products/geeth-db' }],
  },
  {
    id: 'io',
    name: 'GEETH IO',
    product: 'io',
    shape: 'app',
    side: 'right',
    heading: 'Describe the data, and the app follows',
    text: 'Drag and drop in Maya, with AI to guide you. Every application runs on one shared code base, and JSON holds what makes it different.',
    links: [
      { label: 'Meet GEETH IO', path: '/products/geeth-io' },
      { label: 'Meet Maya', path: '/products/maya' },
    ],
  },
  {
    id: 'ai',
    name: 'GEETH AI',
    product: 'ai',
    shape: 'network',
    side: 'left',
    heading: 'One chat, many specialists',
    text: 'Ask in one place. A central Context Switcher hands each task to the agent that knows the subject, with the right knowledge beside it.',
    links: [{ label: 'Meet GEETH AI', path: '/products/geeth-ai' }],
  },
  {
    id: 'cloud',
    name: 'GEETH Cloud',
    product: 'cloud',
    shape: 'cloud',
    side: 'right',
    heading: 'Kept running after launch day',
    text: 'One place to look after the applications that you built with GEETH IO, for the long part of their life: after the first release.',
    links: [{ label: 'Meet GEETH Cloud', path: '/products/geeth-cloud' }],
  },
];
