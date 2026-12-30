import { routes } from '../app.routes';
import { Post } from '../pages/blog/posts';
import { Role } from '../pages/careers/roles';
import { QUESTIONS } from '../pages/faq/questions';
import { Service } from '../services';
import { DETAILS } from '../services/details';
import { INDUSTRIES, PRODUCTS } from '../site';

/** Something the search can find. */
export interface Entry {
  kind: 'Service' | 'Product' | 'Open role' | 'Article' | 'Question' | 'Industry' | 'Page';
  title: string;
  text: string;
  path: string;
  fragment?: string;
}

interface Indexed {
  entry: Entry;
  title: string[];
  /** Words that describe it without being in its title, such as the technologies of a service. */
  keys: string[];
  text: string[];
}

/** "Node.js & C#" becomes node, js, c#. */
const words = (text: string) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z0-9#+]+/).filter(Boolean);

/** Words that say nothing about what somebody is looking for. */
const EMPTY = new Set(words('a an and are at can do does for from how i in is it me my need of on or our the to us we what when where which who with you your'));

/** What visitors may type, and the words this website uses for it. */
const ALSO: Record<string, string[]> = {
  job: ['role', 'careers'], jobs: ['role', 'careers'], vacancy: ['role', 'careers'], work: ['careers'], cv: ['resume', 'careers'], intern: ['associate'],
  price: ['cost'], pricing: ['cost'], prices: ['cost'], rates: ['cost'], fee: ['cost'],
  login: ['sign'], signin: ['sign'], password: ['sign', 'passkeys'], authentication: ['sso', 'sign'],
  phone: ['contact'], call: ['contact'], address: ['contact'], email: ['contact'], location: ['contact'], office: ['contact'],
  ai: ['artificial'], ml: ['machine'], llm: ['ai'], chatgpt: ['ai'], etl: ['pipelines'], devops: ['cloud'], app: ['application', 'applications', 'maya'], apps: ['applications', 'maya'],
  recruiter: ['recruitment'], recruiting: ['recruitment'], hire: ['hiring', 'staffing'], temp: ['contract'], temporary: ['contract'], permanent: ['direct', 'permanent'],
  owner: ['leadership', 'about'], ceo: ['leadership', 'about'], insurance: ['benefits'], vacation: ['benefits'], visa: ['benefits'],
};

function index(entry: Entry, keys = ''): Indexed {
  return { entry, title: words(entry.title), keys: words(keys), text: words(entry.text) };
}

/** Every page of the site, from its route, so that a new page is found without a change here. */
function pages(): Indexed[] {
  return routes.flatMap((route) => {
    const data = route.data;
    if (route.path === undefined || !data || data['hidden']) return [];
    const path = `/${route.path}`;
    const text = String(data['description']);
    const service = data['service'] as Service | undefined;
    if (service) {
      const groups = [...(service.skills ?? []), ...(service.technologies ?? [])].flatMap((group) => group.items);
      return [index({ kind: 'Service', title: service.name, text: service.tagline, path }, [service.heading, text, ...service.panel.items, ...groups].join(' '))];
    }
    const post = data['post'] as Post | undefined;
    if (post) return [index({ kind: 'Article', title: post.title, text, path }, post.topic)];
    const role = data['role'] as Role | undefined;
    if (role) return [index({ kind: 'Open role', title: role.name, text: role.summary, path }, `job role careers ${role.skills} ${role.duties.map((duty) => duty.title).join(' ')}`)];
    const product = PRODUCTS.find((item) => item.page === path);
    if (product) return [index({ kind: 'Product', title: product.name, text: product.description, path }, `${product.purpose} ${product.features.join(' ')}`)];
    return [index({ kind: 'Page', title: String(route.title).split(' | ')[0], text, path })];
  });
}

const INDEX: readonly Indexed[] = [
  ...pages(),
  ...INDUSTRIES.map(({ id, name, roles }) => index({ kind: 'Industry', title: name, text: roles, path: '/industries', fragment: id })),
  ...QUESTIONS.map(({ question, answer }) => index({ kind: 'Question', title: question, text: answer, path: '/faq' })),
  ...Object.entries(DETAILS).flatMap(([path, { questions }]) =>
    questions.map(({ question, answer }) => index({ kind: 'Question', title: question, text: answer, path: `/${path}`, fragment: 'questions' })),
  ),
];

/** How well a typed word fits one of the given words: 1 for the same word, less for the beginning of one. */
function fit(typed: string, list: string[]): number {
  let best = 0;
  for (const word of list) {
    if (word === typed || word === `${typed}s` || `${word}s` === typed) return 1;
    if (typed.length > 1 && word.startsWith(typed)) best = Math.max(best, 0.7);
    else if (typed.length > 3 && word.includes(typed)) best = Math.max(best, 0.3);
  }
  return best;
}

const weight = (typed: string, { title, keys, text }: Indexed) => Math.max(fit(typed, title) * 10, fit(typed, keys) * 5, fit(typed, text) * 2);

/** The best results first. What fits only half of the words comes last, and less than that is left out. */
export function find(query: string, limit = 8): Entry[] {
  const all = words(query);
  const typed = all.filter((word) => !EMPTY.has(word));
  const wanted = typed.length ? typed : all;
  if (!wanted.length) return [];
  return INDEX.map((item) => {
    const points = wanted.map((word) => Math.max(weight(word, item), ...(ALSO[word] ?? []).map((other) => weight(other, item) * 0.8)));
    const found = points.filter(Boolean).length / wanted.length;
    const sum = points.reduce((a, b) => a + b, 0) / wanted.length;
    // Long questions contain many words, so a page with the word in its short title goes first.
    const short = (item.entry.kind === 'Question' ? 0.75 : 1) * (1 + 1 / (item.title.length + 1));
    return { entry: item.entry, points: found < 0.5 ? 0 : sum * found ** 2 * short };
  })
    .filter((item) => item.points > 0)
    .sort((a, b) => b.points - a.points)
    .slice(0, limit)
    .map((item) => item.entry);
}
