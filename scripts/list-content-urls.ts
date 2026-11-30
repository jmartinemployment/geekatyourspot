/**
 * Lists the URL of every use case, blog post and tool page on the site: the hand-coded pages under
 * src/app and the blog posts served from content-writer-output, the same sources the sitemap reads.
 * An export of a use case or a tool is the source of a hand-coded page and has no URL of its own,
 * so those are counted, not listed.
 *
 * Usage: npm run urls
 */
import { join } from "node:path";
import { COLLECTIONS, listEntries } from "../src/lib/content-writer/content.ts";
import { staticRoutes } from "../src/lib/seo/static-routes.ts";

const pages = staticRoutes(join(process.cwd(), "src", "app")).map(({ route }) => route);
const posts = listEntries("blog").map((entry) => entry.href);
const all = [...pages, ...posts];

const twice = all.filter((url, index) => all.indexOf(url) !== index);
if (twice.length > 0) {
  console.error(`urls: ${twice.length} URL(s) have both a page and an export: ${twice.join(", ")}`);
  process.exit(1);
}

let total = 0;
for (const collection of COLLECTIONS) {
  const base = `/${collection}`;
  const urls = all.filter((url) => url === base || url.startsWith(`${base}/`)).sort();
  total += urls.length;
  console.log(`\n${collection} (${urls.length}):`);
  for (const url of urls) console.log(`  ${url}`);
}

const sources = COLLECTIONS.filter((collection) => collection !== "blog").reduce(
  (count, collection) => count + listEntries(collection).length,
  0,
);
console.log(`\n${total} content URLs. ${sources} use case and tool exports are sources with no URL of their own.`);
