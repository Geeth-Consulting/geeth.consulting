// Builds the site into dist/geeth-website/browser and checks that it is complete.
//
// BASE_PATH is the folder the site is served from: empty for a domain of its own, such as
// geeth.consulting, or "/geeth.consulting" for https://geeth-consulting.github.io/geeth.consulting/.
// The GitHub workflow sets it from the repository's Pages settings.
import { execSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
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

const { routes } = JSON.parse(readFileSync(join(dist, 'prerendered-routes.json'), 'utf8'));
const paths = Object.keys(routes).map((route) => `${route}/`.replace(baseHref, '').replace(/^\/|\/$/g, ''));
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
writeFileSync(join(built, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log(`Built ${pages.length} pages and ${paths.length - pages.length} redirects for ${baseHref}`);
