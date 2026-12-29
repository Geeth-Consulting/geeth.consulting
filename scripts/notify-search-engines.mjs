// Tells search engines that take part in IndexNow (https://www.indexnow.org), Bing among them, that the
// site was updated. The deploy workflow runs it once the site is live at geeth.consulting.
// The key only proves that the sender controls the site: the same value is served at /<key>.txt.
import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const key = readdirSync(`${root}/public`).find((name) => /^[0-9a-f]{32}\.txt$/.test(name)).replace('.txt', '');
const urlList = [...readFileSync(`${root}/dist/geeth-website/browser/sitemap.xml`, 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
const { host } = new URL(urlList[0]);

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
});
console.log(`IndexNow answered ${response.status} for ${urlList.length} pages`);
if (!response.ok) process.exit(1);
