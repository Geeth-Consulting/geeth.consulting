# GEETH website

The website of GEETH (Geeth Limited Liability Co.), for https://geeth.consulting. It is an Angular 22
application. Every page is built ahead of time as HTML, so it needs no server and works on GitHub Pages.

## Work on it

Needs Node.js 24.15 or later.

    npm install
    npm start        # http://localhost:4200, reloads as you edit
    npm run build    # the finished site, in dist/geeth-website/browser

## Publish it

Every push to `main` builds and publishes the site (`.github/workflows/deploy.yml`). Set it up once:

1. In the repository, open Settings > Pages and set Source to "GitHub Actions".
2. At the domain's DNS provider, point geeth.consulting at GitHub Pages: A records to 185.199.108.153,
   185.199.109.153, 185.199.110.153 and 185.199.111.153, and a CNAME record from `www` to
   `geeth-consulting.github.io`. Leave the MX (email) records as they are.
3. In Settings > Pages, enter geeth.consulting as the custom domain, and turn on Enforce HTTPS.
4. Run the workflow again (Actions > Deploy to GitHub Pages > Run workflow). The site's address is part
   of the build, so this step is needed whenever the domain changes.

## Where things are

| To change | Edit |
| --- | --- |
| Email, phone, address, legal name, founding year, products, industries | `src/app/site.ts` |
| A staffing, consulting or technology page, or add one | `src/app/services/` |
| Other pages | `src/app/pages/` |
| Menus and footer links | `src/app/layout/menus.ts` |
| Page titles, descriptions, redirects from old addresses | `src/app/app.routes.ts` |
| Colors of a theme, or add one | `src/styles/themes/_definitions.scss` and `src/app/theme/themes.ts` |

## Styles

`src/styles.scss` loads four folders: `abstracts` (functions and mixins), `themes`, `base` and `components`.
Components use tokens such as `var(--accent)` and `var(--surface)`, never fixed colors, so each works in every theme.

A theme is one line: its colors and a recipe, such as `soft`, `glass` or `hard`, that sets corners, borders,
shadows and type. The light and dark versions are derived from that line. The build stops if a text color
would be too faint to read on its background.

## Inquiry form

The site has no server, so the contact form prepares an email in the visitor's own email app.
