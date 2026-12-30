// Builds the site into dist/geeth-website/browser and checks that it is complete.
//
// BASE_PATH is the folder the site is served from: empty for a domain of its own, such as
// geeth.consulting, or "/geeth.consulting" for https://geeth-consulting.github.io/geeth.consulting/.
// The GitHub workflow sets it from the repository's Pages settings.
import { execSync } from 'node:child_process';
import { copyFileSync, existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

// SITE_URL is the address that search engines should list. It is geeth.consulting, unless the workflow says that
// the site is still published at its github.io address: then that one, so that it can be found right away.
const SITE_URL = (process.env.SITE_URL || 'https://geeth.consulting').replace(/\/$/, '').replace(/^http:/, 'https:');
const root = resolve(import.meta.dirname, '..');
const dist = join(root, 'dist/geeth-website');
const built = join(dist, 'browser');
const baseHref = `/${(process.env.BASE_PATH ?? '').replace(/^\/|\/$/g, '')}/`.replace('//', '/');

rmSync(dist, { recursive: true, force: true });
// Git Bash on Windows would rewrite a path argument that starts with a slash, so no shell variables here.
if (!/^https:\/\/[\w./-]+$/.test(SITE_URL)) throw new Error(`Not an address: ${SITE_URL}`);
execSync(`npx ng build --base-href ${baseHref} --define "SITE_URL='${SITE_URL}'"`, { cwd: root, stdio: 'inherit' });

// Angular's fallback shell. Every page is prerendered, so it is not needed.
rmSync(join(built, 'index.csr.html'), { force: true });

// The open-source packages in the scripts ask that their licenses come with them.
// So do the typefaces: their makers and the text of the license they share, after the packages.
const typefaces = join(built, 'assets/fonts');
const makers = readdirSync(typefaces)
  .filter((name) => existsSync(join(typefaces, name, 'LICENSE')))
  .map((name) => ({ name, license: readFileSync(join(typefaces, name, 'LICENSE'), 'utf8').replace(/\r/g, '') }));
const openFontLicense = makers[0].license.slice(makers[0].license.indexOf('This Font Software is licensed'));
if (openFontLicense.length < 3000) throw new Error('The text of the Open Font License was not found.');
writeFileSync(
  join(built, 'licenses.txt'),
  `${readFileSync(join(dist, '3rdpartylicenses.txt'), 'utf8')}\n${'-'.repeat(80)}\nTypefaces, under the SIL Open Font License 1.1\n\n${makers.map(({ name, license }) => `${name}: ${license.split('\n')[0].trim()}`).join('\n')}\n\n${openFontLicense}`,
);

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
/** The articles, with the facts that their pages give to search engines. */
const articles = pages
  .filter((path) => path.startsWith('blog/'))
  .map((path) => {
    const html = readFileSync(join(built, path, 'index.html'), 'utf8');
    const facts = JSON.parse(html.match(/id="structured-data"[^>]*>(.*?)<\/script>/s)[1])['@graph'].find((item) => item['@type'] === 'BlogPosting');
    return { path, ...facts, text: readFileSync(join(root, 'content', `${path}.md`), 'utf8').replace(/\r/g, '').replace(/\]\(\//g, `](${SITE_URL}/`) };
  });
const changed = (path) => articles.find((article) => article.path === path)?.dateModified;
const urls = pages.sort().map((path) => `  <url><loc>${SITE_URL}/${path && `${path}/`}</loc>${changed(path) ? `<lastmod>${changed(path)}</lastmod>` : ''}</url>`);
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
  ['Articles', /^blog/],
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

// The questions on the service pages with their answers, from the pages' structured data.
const answers = pages.flatMap((path) => {
  const data = readFileSync(join(built, path, 'index.html'), 'utf8').match(/id="structured-data"[^>]*>([\s\S]*?)<\/script>/)?.[1];
  const list = data && JSON.parse(data)['@graph'].find((item) => item['@type'] === 'FAQPage')?.mainEntity;
  return list ? [`## ${about.find((page) => page.path === path).line.match(/\[(.*?)\]/)[1]} (${SITE_URL}/${path}/)\n\n${list.map((item) => `**${item.name}** ${item.acceptedAnswer.text}`).join('\n\n')}\n`] : [];
});

// The same guide with the answers and the full text of the articles, for assistants that take everything at once.
writeFileSync(
  join(built, 'llms-full.txt'),
  `${readFileSync(join(built, 'llms.txt'), 'utf8')}\n---\n\n# Questions and answers\n\n${answers.join('\n')}\n${articles.map((article) => `---\n\n# ${article.headline}\n\nBy GEETH, ${article.datePublished}. ${article.url}\n\n${article.text}`).join('\n')}`,
);

// The feed, for feed readers and search engines.
const xml = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const items = articles.map((article) => `    <item><title>${xml(article.headline)}</title><link>${article.url}</link><guid>${article.url}</guid><category>${xml(article.articleSection)}</category><pubDate>${new Date(article.datePublished).toUTCString()}</pubDate><description>${xml(article.description)}</description></item>`);
writeFileSync(
  join(built, 'blog/feed.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n  <channel>\n    <title>The GEETH Blog</title>\n    <link>${SITE_URL}/blog/</link>\n    <atom:link href="${SITE_URL}/blog/feed.xml" rel="self" type="application/rss+xml"/>\n    <description>Articles from the people building GEETH.</description>\n    <language>en-us</language>\n${items.join('\n')}\n  </channel>\n</rss>\n`,
);
console.log(`Built ${pages.length} pages and ${paths.length - pages.length} redirects for ${baseHref}`);
