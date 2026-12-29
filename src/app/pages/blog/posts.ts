import type { ShapeName } from '../../scene/shapes';

/** What an article is about. Its text is in content/blog/<slug>.md. */
export interface Post {
  slug: string;
  title: string;
  /** The title in the browser tab and in search results, up to about 60 letters. */
  searchTitle: string;
  /** Shown in lists and in search results, up to about 160 letters. */
  description: string;
  topic: string;
  /** Year, month, day. */
  published: string;
  updated?: string;
  minutes: number;
  /** The 3D object beside the title. */
  scene: ShapeName;
}

/** The newest or most interesting first: the first one is shown large. */
export const POSTS: readonly Post[] = [
  {
    slug: '3d-website-without-a-3d-library',
    title: 'We built a 3D website without a 3D library',
    searchTitle: 'A 3D Website Without a 3D Library | GEETH Blog',
    description: 'How 5,000 blocks turn from a logo into a house and a database as you scroll, in about 20 kilobytes of our own code, and why the text still comes first.',
    topic: 'Engineering',
    published: '2026-12-29',
    minutes: 3,
    scene: 'logo',
  },
  {
    slug: 'geeth-db-benchmarks',
    title: 'How fast is GEETH DB? Our results, including where it loses',
    searchTitle: 'GEETH DB Benchmarks vs. SQLite and FAISS | GEETH Blog',
    description: 'GEETH DB searched 522,931 texts in 15 ms, 23 times faster than SQLite full-text search. Vector search, accuracy, writes, and the cases where others win.',
    topic: 'Data',
    published: '2026-12-29',
    minutes: 3,
    scene: 'drum',
  },
  {
    slug: 'make-a-website-ai-assistants-can-read',
    title: 'How to make a website that AI assistants can read',
    searchTitle: 'Make a Website AI Assistants Can Read | GEETH Blog',
    description: 'Five things that help ChatGPT, Claude, Gemini, Perplexity and search engines read your website, how we did them here, and what nobody can promise.',
    topic: 'Search and AI',
    published: '2026-12-29',
    minutes: 3,
    scene: 'network',
  },
  {
    slug: 'contract-contract-to-hire-or-direct-placement',
    title: 'Contract, contract-to-hire or direct placement?',
    searchTitle: 'Contract vs. Contract-to-Hire vs. Direct Hire | GEETH',
    description: 'When to choose contract staffing, contract-to-hire or direct placement: a side-by-side table, four questions that settle most cases, and common mistakes.',
    topic: 'Hiring',
    published: '2026-12-29',
    minutes: 3,
    scene: 'people',
  },
  {
    slug: 'single-sign-on-and-passkeys-explained',
    title: 'Single sign-on and passkeys, explained without jargon',
    searchTitle: 'Single Sign-On and Passkeys Explained | GEETH Blog',
    description: 'What happens when people sign in once for every app, why a passkey is hard to steal, which protection fits which app, and what to ask a provider.',
    topic: 'Security',
    published: '2026-12-29',
    minutes: 3,
    scene: 'globe',
  },
  {
    slug: 'one-database-for-sql-documents-and-vectors',
    title: 'Why we are writing one database for SQL, documents and vectors',
    searchTitle: 'One Database for SQL, Documents and Vectors | GEETH',
    description: 'Most applications run three or four data stores. GEETH DB is one engine, written in Rust, for tables, documents, search, vectors and big data jobs.',
    topic: 'Data',
    published: '2026-12-29',
    minutes: 3,
    scene: 'cloud',
  },
  {
    slug: 'from-floor-plan-to-3d-house',
    title: 'From a floor plan to a house you can walk through',
    searchTitle: 'From Floor Plan to 3D House in the Browser | GEETH',
    description: 'How GEETH Design turns a floor plan drawn to scale into a 3D building you can walk through in the browser, on a phone or in a VR headset.',
    topic: 'Design',
    published: '2026-12-29',
    minutes: 3,
    scene: 'house',
  },
  {
    slug: 'schema-first-app-development',
    title: 'Schema first: describe the data, and let the app follow',
    searchTitle: 'Schema-First App Development Explained | GEETH Blog',
    description: 'Why describing the data first keeps the database, the API and the screens in step, how GEETH IO and SchematicGT.js use it, and when not to do it.',
    topic: 'Engineering',
    published: '2026-12-29',
    minutes: 3,
    scene: 'app',
  },
  {
    slug: 'one-theme-library-for-every-app',
    title: 'One theme library, 119 themes, and a build that refuses pale text',
    searchTitle: 'One Theme Library for Every App | GEETH Blog',
    description: 'How Geeth Theme describes each of its 119 themes in one line, stops the build when text is too faint, and lets several apps improve it without breaking.',
    topic: 'Design',
    published: '2026-12-29',
    minutes: 3,
    scene: 'book',
  },
];

export const BLOG = {
  title: 'The GEETH Blog',
  description: 'Articles from the people building GEETH: databases, 3D on the web, sign-in security, schema-first apps, AI and search, and how to hire.',
} as const;

/** "December 29, 2026", the same on the server and in every time zone. */
export function dateText(date: string): string {
  return new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`));
}
