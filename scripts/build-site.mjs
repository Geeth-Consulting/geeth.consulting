// Builds the site into dist/geeth-website/browser and checks that it is complete.
//
// BASE_PATH is the folder the site is served from: empty for a domain of its own, such as
// geeth.consulting, or "/geeth.consulting" for https://geeth-consulting.github.io/geeth.consulting/.
// The GitHub workflow sets it from the repository's Pages settings.
import { execSync } from 'node:child_process';
import { copyFileSync, existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const SITE_URL = 'https://geeth.consulting';
const root = resolve(import.meta.dirname, '..');
const dist = join(root, 'dist/geeth-website');
const built = join(dist, 'browser');
const baseHref = `/${(process.env.BASE_PATH ?? '').replace(/^\/|\/$/g, '')}/`.replace('//', '/');

rmSync(dist, { recursive: true, force: true });
// Git Bash on Windows would rewrite a path argument that starts with a slash, so no shell variables here.
execSync(`npx ng build --base-href ${baseHref}`, { cwd: root, stdio: 'inherit' });

// Angular's fallback shell. Every page is prerendered, so it is not needed.
rmSync(join(built, 'index.csr.html'), { force: true });

// The open-source packages in the scripts ask that their licenses come with them.
copyFileSync(join(dist, '3rdpartylicenses.txt'), join(built, 'licenses.txt'));

// GitHub Pages shows 404.html for an address that does not exist.
copyFileSync(join(built, '404/index.html'), join(built, '404.html'));
rmSync(join(built, '404'), { recursive: true });

const { routes } = JSON.parse(readFileSync(join(dist, 'prerendered-routes.json'), 'utf8'));
const paths = Object.keys(routes).map((route) => `${route}/`.replace(baseHref, '').replace(/^\/|\/$/g, '')).filter((path) => path !== '404');
const pages = [];
for (const path of paths) {
  const file = join(built, path, 'index.html');
  if (!existsSync(file)) throw new Error(`Missing page: ${file}`);
  if (!readFileSync(file, 'utf8').includes('http-equiv="refresh"')) pages.push(path);
}
for (const name of readdirSync(join(root, 'public'), { recursive: true })) {
  if (!existsSync(join(built, name))) throw new Error(`Missing file: ${name}`);
}

// Search engines get every page that is not a redirect.
const urls = pages.sort().map((path) => `  <url><loc>${SITE_URL}/${path && `${path}/`}</loc></url>`);
writeFileSync(
  join(built, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
);

// Every crawler is welcome. The ones below are named so that each finds an explicit answer: search
// engines first, then AI assistants. Some of the AI crawlers also collect text to train models
// (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot, Meta-ExternalAgent). To keep the
// site out of training, move those to a group of their own with "Disallow: /".
const CRAWLERS = [
  'Googlebot', 'Bingbot', 'Slurp', 'DuckDuckBot', 'Applebot', 'YandexBot', 'Baiduspider',
  'OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'Claude-SearchBot', 'Claude-User', 'ClaudeBot',
  'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'DuckAssistBot',
  'xAI-SearchBot', 'GrokBot', 'Amazonbot', 'Meta-ExternalAgent', 'MistralAI-User', 'CCBot',
];
writeFileSync(
  join(built, 'robots.txt'),
  `User-agent: *\nAllow: /\n\n${CRAWLERS.map((name) => `User-agent: ${name}`).join('\n')}\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
);

// A guide to the site for AI assistants (https://llmstxt.org), made from the pages' own titles and descriptions.
const text = (html) => html.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const about = pages.map((path) => {
  const html = readFileSync(join(built, path, 'index.html'), 'utf8');
  const title = text(html.match(/<title>(.*?)<\/title>/s)[1]).split(' | ')[0];
  const description = text(html.match(/<meta name="description" content="(.*?)"/s)[1]);
  return { path, line: `- [${title}](${SITE_URL}/${path && `${path}/`}): ${description}` };
});
const SECTIONS = [
  ['Staffing', /^(staffing|outsourcing|services|industries|careers)/],
  ['Consulting and technology', /^(consulting|technology)/],
  ['Products', /^products/],
  ['Company', /^(about|how-we-work|training|benefits|contact|faq)/],
  ['Optional', /./],
];
const home = about.find((page) => page.path === '');
const left = new Set(about.filter((page) => page !== home));
const guide = SECTIONS.map(([name, pattern]) => {
  const own = [...left].filter((page) => pattern.test(page.path));
  own.forEach((page) => left.delete(page));
  return `## ${name}\n\n${own.map((page) => page.line).join('\n')}\n`;
});
writeFileSync(join(built, 'llms.txt'), `# GEETH\n\n> ${home.line.split('): ')[1]}\n\n${guide.join('\n')}`);
console.log(`Built ${pages.length} pages and ${paths.length - pages.length} redirects for ${baseHref}`);
