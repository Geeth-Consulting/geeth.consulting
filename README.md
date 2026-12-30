# GEETH website

The website of GEETH (Geeth Limited Liability Co.), for https://geeth.consulting. It is an Angular 22
application. Every page is built ahead of time as HTML, so it needs no server and works on GitHub Pages.

## Work on it

Needs Node.js 24.15 or later. The themes and shared components live in their own repository,
[geeth-core/theme](https://github.com/geeth-core/theme), which is a submodule in `libs/theme`.

    git submodule update --init    # once, after cloning
    npm install
    npm start        # http://localhost:4200, reloads as you edit
    npm run build    # the finished site, in dist/geeth-website/browser

## Publish it

Every push to `main` builds and publishes the site (`.github/workflows/deploy.yml`). Set it up once:

1. In the repository, open Settings > Pages and set Source to "GitHub Actions".
2. This repository is public, but the theme is private, so the build needs a token to read it. Save one of these under
   Settings > Secrets and variables > Actions, with exactly this name:
   - `NPM_TOKEN`: an npm token that can read `@geeth.io`. The build then takes the theme from npm, in the version that
     `package-lock.json` names, so publish a new theme version to npm before the website uses it.
   - `THEME_TOKEN`: a fine-grained GitHub token for geeth-core/theme only, with read access to its contents.
3. At the domain's DNS provider, point geeth.consulting at GitHub Pages: A records to 185.199.108.153,
   185.199.109.153, 185.199.110.153 and 185.199.111.153, and a CNAME record from `www` to
   `geeth-consulting.github.io`. Leave the MX (email) records as they are.
4. In Settings > Pages, enter geeth.consulting as the custom domain, and turn on Enforce HTTPS.
5. Run the workflow again (Actions > Deploy to GitHub Pages > Run workflow). The site's address is part
   of the build, so this step is needed whenever the domain changes. Without it, the pages load without styles, because
   they still ask for them in the folder of the github.io address.

## Where things are

| To change | Edit |
| --- | --- |
| Email, phone, address, legal name, founding year, products, industries | `src/app/site.ts` |
| A staffing, consulting or technology page, or add one | `src/app/services/` |
| Other pages | `src/app/pages/` |
| Questions and answers | `src/app/pages/faq/questions.ts` |
| A product's page | `src/app/pages/product/product-pages.ts` |
| Open roles, and the place of work for Google's job search | `src/app/pages/careers/roles.ts` |
| Animations | `src/styles/components/_motion.scss` |
| Menus and footer links | `src/app/layout/menus.ts` |
| Page titles, descriptions, redirects from old addresses | `src/app/app.routes.ts` |
| Colors of a theme, or add one | `libs/theme/themes.json`, then `npm run build` in `libs/theme` |

## Styles

The theme library in `libs/theme` brings the themes, page defaults and shared components (buttons, cards, forms,
banners, lists). `src/styles.scss` loads it without its `g-` class prefix, and `src/styles/components` adds the
parts that only this website has. Use tokens such as `var(--g-accent)` and `var(--g-surface)`, never fixed colors,
so that each part works in every theme.

To change the library: edit it in `libs/theme`, run `npm install`, `npm run build` and `npm test` there, commit
and push it, then commit the new submodule version here.

A theme is one line: its colors and a recipe, such as `soft`, `glass` or `hard`, that sets corners, borders,
shadows and type. The light and dark versions are derived from that line. The build stops if a text color
would be too faint to read on its background.

Headings use Red Hat Display and text uses Red Hat Text (both under the SIL Open Font License, served from this site).
The brackets behind the banners come from the GEETH logo (the `bracket` mixin).

The Size tab of the theme panel (text size, density, effects) is made for apps. `src/styles/components/_sizes.scss` applies it to
this website, and `src/app/scene/player.ts` stops the 3D scenes when effects are off.

## Texts, names and licenses

- Write every text yourself. Do not take sentences, or names of methods and programs, from the websites of other companies.
- State only what the company can show, for example no numbers of candidates or clients that nobody counted.
- The logos in `public/assets/img/clients` are trademarks of their owners. To show only a company's name, remove `logo` from its line in
  `src/app/pages/about/clients.ts`.
- The build writes `licenses.txt` with the licenses of the packages and typefaces. The Terms link to it.
- The company's address is in `src/app/site.ts`, and as text in the Privacy Policy and the Terms.

## 3D scenes

The home page and the page banners show objects made of 5,000 blocks, drawn by our own small WebGL engine in
`src/app/scene`. It loads after the page, and pages work without it.

- `shapes.ts`: one function for each object. `engine.ts` draws them, `player.ts` decides when.
- `src/app/pages/home/chapters.ts`: the texts of the home page, and the object of each.
- `scenes.ts`, and `scene` in `app.routes.ts`: the object in the banner of each page.
- Colors come from the theme, see `src/styles/components/_scene.scss`.

## Blog

To add an article:

1. Write `content/blog/<address>.md`. It can use ## headings, lists, tables, code, **bold** and links.
2. Add it at the top of `src/app/pages/blog/posts.ts`, and import its text in `texts.ts`.

The build does the rest: the page, its search data, the site map, the feed (`blog/feed.xml`) and the guides for AI assistants.

## Service pages

Each page in `src/app/services/` has an entry in `details.ts`: the steps of the work, the questions clients ask, and an article that goes
further. The build stops when a service has no entry. The questions also reach search engines (as FAQPage data) and `llms-full.txt`.
The hiring guide on /staffing/ is `src/app/pages/service/hiring-guide.ts`: every answer gives points to the ways of hiring it speaks for.

## Search

The search window (the magnifier in the header, or Ctrl K) finds every page by itself, from its route in `app.routes.ts`. Words that visitors
type and the site does not use, such as "vacancy", are in the list `ALSO` in `src/app/layout/search-index.ts`. No query leaves the browser.

## Search engines and AI assistants

The build does this for every page: a title, description and canonical address (`app.routes.ts`), structured
data (`page-meta.ts`), `sitemap.xml`, `robots.txt`, and `llms.txt`, a guide for AI assistants (`llms-full.txt`
adds the full articles). All of them use the address that GitHub Pages reports at
the time of the deploy: https://geeth.consulting. After each deploy, `scripts/notify-search-engines.mjs` announces the pages to Bing and the other
IndexNow search engines. The questions page (`src/app/pages/faq/questions.ts`) gives assistants short facts to quote.

Once the site is live, register it. Both services verify the domain with a DNS record:

1. Google Search Console (https://search.google.com/search-console): add the domain geeth.consulting, then
   submit https://geeth.consulting/sitemap.xml under Sitemaps.
2. Bing Webmaster Tools (https://www.bing.com/webmasters): import the site from Google Search Console.
   Yahoo and DuckDuckGo take most of their results from Bing.
3. Google Business Profile (https://business.google.com): add the company, with the same name, address and
   phone number as on this site.

## Inquiry form

The site has no server, so the contact form prepares an email in the visitor's own email app.
