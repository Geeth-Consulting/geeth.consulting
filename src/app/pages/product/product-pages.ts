/** What a product page shows beyond the product's entry in site.ts. */
export interface ProductPageContent {
  /** Product id, as in site.ts. */
  id: string;
  /** Browser title and search description. */
  title: string;
  description: string;
  heading: string;
  lead: string;
  intro: { heading: string; paragraphs: string[] };
  features: { heading: string; items: { title: string; text: string }[] };
  steps?: { heading: string; items: { title: string; text: string }[] };
  code?: { heading: string; text: string; lines: string; label: string };
  checks?: { heading: string; text: string; items: string[] };
}

/** One page for each product, at the address given in site.ts. GEETH IO and Maya have pages of their own. */
export const PRODUCT_PAGES: readonly ProductPageContent[] = [
  {
    id: 'world',
    title: 'GEETH World, Single Sign-On for Every App | GEETH',
    description: 'GEETH World is single sign-on and access management for every app a company runs, with passkeys, security keys, two-step verification and an admin console.',
    heading: 'One secure sign-in for every app',
    lead: 'GEETH World is single sign-on and access management for every app a company runs.',
    intro: {
      heading: 'Sign in once, and stay signed in',
      paragraphs: ['People sign in once and move between your applications without signing in again. Signing out of one app signs out of all of them.', 'Your teams manage users and apps from one place.'],
    },
    features: {
      heading: 'Everything sign-in needs, in one platform',
      items: [
        { title: 'Single sign-on', text: 'One account for every app, built on OpenID Connect and OAuth 2.1 with PAR, PKCE and DPoP.' },
        { title: 'Passkeys and security keys', text: 'Passwordless sign-in with fingerprint, face or screen lock, and hardware security keys for the most sensitive apps.' },
        { title: 'Two-step verification', text: 'Authenticator app codes, one-tap approval on a paired phone, recovery codes, and one-time codes by email or text.' },
        { title: 'ID verification', text: 'People can verify their identity with a photo ID and a selfie. An administrator reviews each check; photos are encrypted and deleted on schedule.' },
        { title: 'Admin console', text: 'Manage tenants, apps, users and administrators with roles. Every change is recorded in an audit log, and the console accepts security keys only.' },
        { title: 'For developers', text: 'SDKs for Node.js and Angular, copy-ready examples, and support for any standard OpenID Connect library.' },
      ],
    },
    steps: {
      heading: 'Live in three steps',
      items: [
        { title: 'Register your app', text: 'An administrator adds the app in the admin console with its sign-in addresses and receives its credentials.' },
        { title: 'Add the SDK', text: 'Drop in the Node.js or Angular SDK, or use any OpenID Connect library in your language.' },
        { title: 'People sign in once', text: 'Users sign in with a passkey, password and second step, or security key, and are signed in to every app.' },
      ],
    },
    checks: {
      heading: 'Secure by design',
      text: 'GEETH World is built in-house with very few third-party dependencies, so every part of the sign-in path is code we control and review. Each app chooses the protection it needs: any sign-in, two factors, or a security key that never leaves its device.',
      items: ['Open standards: OpenID Connect, OAuth 2.1, WebAuthn passkeys', 'Passwords hashed with Argon2id; sensitive data encrypted at rest', 'Least-privilege database access for every service', 'Rate limits and built-in protection against password guessing', 'Every administrator action recorded in the audit log'],
    },
  },
  {
    id: 'design',
    title: 'GEETH Design, Floor Plans, 3D and Design Studio | GEETH',
    description: 'GEETH Design is one studio for diagrams, floor plans, 3D houses, web games, static websites, greeting cards, RSVPs and children’s books, with an AI partner.',
    heading: 'Draw it, see it in 3D, share it',
    lead: 'GEETH Design is one studio for house plans, diagrams, websites, games and print, with an AI partner beside you.',
    intro: {
      heading: 'From a floor plan to a house you can see',
      paragraphs: ['Draw floor plans up to permit sets, and see every level as a real 3D house.', 'Work on it together: people review the design live, or through a link you share.'],
    },
    features: {
      heading: 'One canvas, many kinds of work',
      items: [
        { title: 'House plans', text: 'Walls, rooms, doors and dimensions, from the first sketch to a permit set.' },
        { title: '3D rendering', text: 'Every level of the plan as a 3D house.' },
        { title: 'Diagrams', text: 'Flowcharts and drawings that explain how things work.' },
        { title: 'Websites and web games', text: 'Design static websites and build games that run in a browser.' },
        { title: 'Cards and invitations', text: 'Greeting cards, and invitations with an RSVP.' },
        { title: 'Children’s books', text: 'Illustrated pages, laid out as a book.' },
      ],
    },
  },
  {
    id: 'ai',
    title: 'GEETH AI, One Chat with Expert Agents | GEETH',
    description: 'GEETH AI, coming soon: one chat with domain knowledge, a central Context Switcher, specialized node agents, retrieval-augmented generation and fine-tuned models.',
    heading: 'One chat that knows your field',
    lead: 'GEETH AI answers questions and completes tasks with the knowledge of your domain. You stay in one conversation, whatever the subject.',
    intro: {
      heading: 'The Context Switcher decides who answers',
      paragraphs: ['A central intelligence, the Context Switcher, reads each request and hands it to the node agent that knows the subject.', 'When you change the subject, it changes the context. You do not have to start a new chat or choose a tool.'],
    },
    features: {
      heading: 'Built for finishing tasks',
      items: [
        { title: 'One chat', text: 'A single conversation for every subject and task.' },
        { title: 'Context Switcher', text: 'Routes each request and keeps the right context with it.' },
        { title: 'Node agents', text: 'Specialists, each with the knowledge and tools for its own domain.' },
        { title: 'Retrieval-augmented generation', text: 'Answers draw on documents that are looked up for each question (RAG).' },
        { title: 'Fine-tuned models', text: 'Models trained further for a specific kind of work.' },
        { title: 'Task optimized', text: 'Designed to get work done, not only to reply.' },
      ],
    },
    steps: {
      heading: 'How a question finds its answer',
      items: [
        { title: 'You ask', text: 'Write your question or task in the one chat.' },
        { title: 'The context is chosen', text: 'The Context Switcher picks the agent and the knowledge that fit.' },
        { title: 'The agent answers', text: 'The node agent works on it and replies in the same chat.' },
      ],
    },
  },
  {
    id: 'db',
    title: 'GEETH DB, SQL, Documents, Vectors and Jobs | GEETH',
    description: 'GEETH DB, coming soon: a lightweight database written in Rust, with one engine for SQL, documents, key-value caching, vector search and large data jobs.',
    heading: 'One engine for all of your data',
    lead: 'GEETH DB is a lightweight database of its own, written in Rust. It brings SQL, documents, vectors and big data jobs together in one engine.',
    intro: {
      heading: 'The same data, in the language you prefer',
      paragraphs: ['Ask in SQL or with document queries. Search by words, by meaning, or by both. Run a job over a whole table on every processor core.', 'Your data can be larger than memory, and it can grow from one computer to a cluster.'],
    },
    features: {
      heading: 'What one engine covers',
      items: [
        { title: 'SQL and documents', text: 'Tables and JSON-like documents in the same database, with joins, indexes and exact decimals.' },
        { title: 'Vector and text search', text: 'Find the texts that fit best by their words, by vectors of what they mean, or by both.' },
        { title: 'Big data jobs', text: 'Work through whole tables in steps, on all processor cores.' },
        { title: 'Answers from your texts', text: 'Let an AI answer questions from your own text, and see which sentences it used (RAG).' },
        { title: 'Replicas and clusters', text: 'Three computers can each hold all the data, and a cluster can share out one large database.' },
        { title: 'Backups to any moment', text: 'Encrypted backups let you go back to the moment before a mistake.' },
      ],
    },
    code: {
      heading: 'Query it two ways, then run a job',
      text: 'GEETH DB Navigator, an app in your browser, shows your records, queries and indexes. Programs connect from TypeScript, JavaScript, Python and Rust.',
      label: 'GEETH DB commands',
      lines: `geethdb init

geethdb query "SELECT name, balance FROM users
               WHERE balance > 4"

geethdb query "db.users.find({tags: 'a'}, {name: 1})"

geethdb query "FROM users | FLATMAP tags AS tag
               | REDUCE count(*) AS users BY tag
               | SORT BY users DESC"`,
    },
  },
  {
    id: 'cloud',
    title: 'GEETH Cloud, DevOps for GEETH IO Applications | GEETH',
    description: 'GEETH Cloud, coming soon: a central DevOps platform, optimized for maintaining the applications you build with GEETH IO.',
    heading: 'One place to run what you build',
    lead: 'GEETH Cloud is a central DevOps platform, optimized for maintaining applications built with GEETH IO.',
    intro: {
      heading: 'Made for applications with one core',
      paragraphs: ['Applications built with GEETH IO share the same core code base. GEETH Cloud is designed around that, so many applications can be looked after in the same way.', 'Build in Maya, then maintain the result in GEETH Cloud.'],
    },
    features: {
      heading: 'What it is for',
      items: [
        { title: 'Centralized', text: 'Your applications in one place, not spread over separate tools.' },
        { title: 'Optimized for GEETH IO', text: 'Designed for the way GEETH IO applications are built.' },
        { title: 'Made for maintenance', text: 'For the long part of an application’s life: after its first release.' },
      ],
    },
  },
];
