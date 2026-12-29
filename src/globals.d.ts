/** The address that the site is published at. The build sets it (see scripts/build-site.mjs and angular.json). */
declare const SITE_URL: string;

/** Articles, as text. */
declare module '*.md' {
  const text: string;
  export default text;
}
