import threeD from '../../../../content/blog/3d-website-without-a-3d-library.md';
import hiring from '../../../../content/blog/contract-contract-to-hire-or-direct-placement.md';
import floorPlan from '../../../../content/blog/from-floor-plan-to-3d-house.md';
import benchmarks from '../../../../content/blog/geeth-db-benchmarks.md';
import assistants from '../../../../content/blog/make-a-website-ai-assistants-can-read.md';
import database from '../../../../content/blog/one-database-for-sql-documents-and-vectors.md';
import theme from '../../../../content/blog/one-theme-library-for-every-app.md';
import schema from '../../../../content/blog/schema-first-app-development.md';
import signIn from '../../../../content/blog/single-sign-on-and-passkeys-explained.md';

/** The text of each article, by the slug in posts.ts. */
export const TEXTS: Readonly<Record<string, string>> = {
  '3d-website-without-a-3d-library': threeD,
  'contract-contract-to-hire-or-direct-placement': hiring,
  'from-floor-plan-to-3d-house': floorPlan,
  'geeth-db-benchmarks': benchmarks,
  'make-a-website-ai-assistants-can-read': assistants,
  'one-database-for-sql-documents-and-vectors': database,
  'one-theme-library-for-every-app': theme,
  'schema-first-app-development': schema,
  'single-sign-on-and-passkeys-explained': signIn,
};
