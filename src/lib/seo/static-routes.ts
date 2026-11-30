import fs from "node:fs";
import path from "node:path";

/**
 * Every static route under an app directory that search engines may index. The sitemap lists these
 * and scripts/page-dates.ts dates them, so both read them from here and cannot disagree. No @/
 * imports: the script runs under Node, which does not resolve the alias.
 */

/**
 * A page that tells search engines not to index it does not belong in the sitemap, or the two
 * signals contradict each other. Pages opt out with `robots: { index: false, ... }` in their
 * metadata, so that is what this looks for.
 */
function isNoindex(pageFile: string): boolean {
  return /robots:\s*\{\s*index:\s*false/.test(fs.readFileSync(pageFile, "utf8"));
}

export type StaticRoute = Readonly<{ route: string; file: string }>;

export function staticRoutes(dir: string, segments: readonly string[] = []): StaticRoute[] {
  const routes: StaticRoute[] = [];

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isFile() && entry.name === "page.tsx") {
      if (!isNoindex(full)) routes.push({ route: `/${segments.join("/")}`, file: full });
      continue;
    }
    if (!entry.isDirectory()) continue;

    const name = entry.name;
    if (name.startsWith("_") || name.startsWith("@") || name === "api") continue;
    if (name.startsWith("[")) continue;

    const isGroup = name.startsWith("(") && name.endsWith(")");
    routes.push(...staticRoutes(full, isGroup ? segments : [...segments, name]));
  }

  return routes;
}
