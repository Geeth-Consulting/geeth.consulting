// Tells search engines that take part in IndexNow (https://www.indexnow.org), Bing among them, that the
// site was updated. The deploy workflow runs it, with the address that the site is published at.
// The key only proves that the sender controls the site: the same value is served at /<key>.txt.
import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const key = readdirSync(`${root}/public`).find((name) => /^[0-9a-f]{32}\.txt$/.test(name)).replace('.txt', '');
const site = (process.env.SITE_URL || 'https://geeth.consulting').replace(/\/$/, '').replace(/^http:/, 'https:');
const sitemap = await fetch(`${site}/sitemap.xml`);
if (!sitemap.ok) throw new Error(`The site map answered ${sitemap.status}`);
const urlList = [...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
const { host } = new URL(urlList[0]);

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation: `${site}/${key}.txt`, urlList }),
});
console.log(`IndexNow answered ${response.status} for ${urlList.length} pages`);
if (!response.ok) process.exit(1);
