/**
 * Keeps the last-changed date of every sitemap page in src/data/seo/page-dates.json.
 *
 * A page's date moves only when what the page says moves: its text, its links or its structured
 * data. Each page has a fingerprint of that content, taken from its source files with the styling,
 * ids, imports and comments left out, and the date is the day the fingerprint last changed. The
 * navbar, the footer, the scheduler and the other parts every page shares are not part of it, so a
 * change to one of them does not mark the whole site as changed.
 *
 * Usage:
 *   npm run dates         records today's date for every page whose content changed, and for new pages
 *   npm run check:dates   fails when a page's content no longer matches its recorded fingerprint
 *
 * npm run build runs the check, so a page cannot ship with a date older than its content. Run
 * npm run dates after editing a page and commit the file with the edit. The check reads only source
 * files, never git, because Vercel builds from a shallow clone. The first dates came from the commit
 * history, 2026-11-30.
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import { pathToFileURL } from "node:url";
import { staticRoutes } from "../src/lib/seo/static-routes.ts";
import type { GlossaryTerm } from "../src/types/glossary.ts";
import type { HandCodedPost } from "../src/data/blog/hand-coded-posts.ts";
import type { SiteMenuConfiguration } from "../src/data/navigation/site-menus.ts";

const DATES_FILE = join("src", "data", "seo", "page-dates.json");
const TOOL_HUBS = ["/tools", "/tools/accounting", "/tools/marketing", "/tools/business-operations"];

export type PageDate = Readonly<{ date: string; hash: string }>;
type PageDates = Record<string, PageDate>;

export function fingerprint(content: string): string {
  return createHash("sha256").update(content).digest("hex").slice(0, 16);
}

/**
 * A source file's content without its styling, ids, imports, comments and layout whitespace. `path`
 * is the page's own address, handed to its hero for the breadcrumbs.
 */
export function sourceContent(source: string): string {
  const braces = String.raw`\{(?:[^{}]|\{[^{}]*\})*\}`;
  const presentational = new RegExp(
    String.raw`\s(?:className|id|key|style|prefetch|target|rel|path)=(?:"[^"]*"|'[^']*'|${braces})`,
    "g",
  );
  return source
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "")
    .replace(/^import\s[^;]*?["'][^"']+["'];?[ \t\r]*$/gm, "")
    .replace(presentational, "")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** An exported post's title, description, structured data and body, without classes and ids. */
export function exportContent(html: string): string {
  const parts = [
    /<title>[\s\S]*?<\/title>/.exec(html)?.[0] ?? "",
    /<meta name="description"[^>]*>/.exec(html)?.[0] ?? "",
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/.exec(html)?.[0] ?? "",
    /<body[^>]*>[\s\S]*<\/body>/.exec(html)?.[0] ?? "",
  ];
  return parts
    .join(" ")
    .replace(/\s(?:class|id)="[^"]*"/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Components and data that belong to pages, not the ones every page shares. */
function belongsToPages(root: string, file: string): boolean {
  const parts = relative(root, file).split(sep);
  if (parts.includes("shared")) return false;
  if (parts[1] === "data") return !["navigation", "blog", "glossary", "seo"].includes(parts[2]);
  if (parts[1] !== "components") return false;
  if (["ui", "layout", "analytics", "glossary"].includes(parts[2])) return false;
  // The exported-post renderer sits directly under components/blog; hand-coded posts sit deeper.
  return !(parts[2] === "blog" && parts.length === 4);
}

function resolveImport(root: string, from: string, specifier: string): string | null {
  const base = specifier.startsWith("@/")
    ? join(root, "src", specifier.slice(2))
    : specifier.startsWith(".")
      ? join(dirname(from), specifier)
      : null;
  if (base === null) return null;
  const candidates = [base, `${base}.tsx`, `${base}.ts`, join(base, "index.tsx"), join(base, "index.ts")];
  return candidates.find((candidate) => /\.tsx?$/.test(candidate) && existsSync(candidate)) ?? null;
}

/** The page file and every page-owned file it imports, in import order. */
function pageContent(root: string, pageFile: string): string {
  const seen = new Set<string>();
  const contents: string[] = [];

  const visit = (file: string): void => {
    if (seen.has(file)) return;
    seen.add(file);
    const source = readFileSync(file, "utf8");
    contents.push(sourceContent(source));
    for (const match of source.matchAll(/^import\s[^;]*?["']([^"']+)["']/gm)) {
      const imported = resolveImport(root, file, match[1]);
      if (imported && belongsToPages(root, imported)) visit(imported);
    }
  };

  visit(pageFile);
  return contents.join("\n");
}

function htmlFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    // `old/` holds superseded drafts; the post loader skips it too.
    if (entry.isDirectory()) return entry.name === "old" ? [] : htmlFiles(full);
    return entry.name.endsWith(".html") ? [full] : [];
  });
}

/** Exported posts by route. Two exports can share a route, so each route keeps every version. */
function exportedPosts(root: string, handCoded: ReadonlySet<string>): Map<string, string[]> {
  const posts = new Map<string, string[]>();
  for (const file of htmlFiles(join(root, "content-writer-output"))) {
    const html = readFileSync(file, "utf8");
    const canonical = /<link rel="canonical" href="([^"]+)"/.exec(html)?.[1];
    if (!canonical) continue;
    const route = new URL(canonical).pathname.replace(/\/$/, "");
    const [collection, department, ...rest] = route.split("/").filter(Boolean);
    if (collection !== "blog" || !department || rest.length < 1 || rest.length > 2) continue;
    if (handCoded.has(route)) continue;
    posts.set(route, [...(posts.get(route) ?? []), exportContent(html)]);
  }
  return posts;
}

/** What a tools hub shows of each tool: the registry fields its cards print. */
function toolCards(root: string, department: string | null): string {
  const dir = join(root, "src", "data", "tools");
  const cards = readdirSync(dir)
    .filter((name) => name.endsWith(".ts"))
    .map((name) => {
      const source = readFileSync(join(dir, name), "utf8").split(/"sections"\s*:/)[0];
      const field = (key: string): string =>
        new RegExp(String.raw`"${key}"\s*:\s*"((?:[^"\\]|\\.)*)"`).exec(source)?.[1] ?? "";
      return ["department", "useCase", "slug", "title", "description"].map(field);
    })
    .filter(([cardDepartment]) => department === null || cardDepartment === department)
    .map((card) => card.join("|"));
  return cards.sort().join("\n");
}

async function load<T>(root: string, file: string): Promise<T> {
  return (await import(pathToFileURL(join(root, file)).href)) as T;
}

/** The content of every sitemap page, keyed by its path and query. */
export async function collectPages(root: string): Promise<Map<string, string>> {
  const { HAND_CODED_POSTS } = await load<{ HAND_CODED_POSTS: readonly HandCodedPost[] }>(
    root,
    "src/data/blog/hand-coded-posts.ts",
  );
  const { GLOSSARY_TERMS } = await load<{ GLOSSARY_TERMS: GlossaryTerm[] }>(
    root,
    "src/data/glossary/terms.ts",
  );
  const { TOOLS_MENU } = await load<{ TOOLS_MENU: SiteMenuConfiguration }>(
    root,
    "src/data/navigation/site-menus.ts",
  );
  const { DEFAULT_LETTER, groupByLetter } = await load<
    typeof import("../src/lib/glossary-letters.ts")
  >(root, "src/lib/glossary-letters.ts");

  const pages = new Map<string, string>();
  for (const { route, file } of staticRoutes(join(root, "src", "app"))) {
    pages.set(route, pageContent(root, file));
  }

  const posts = exportedPosts(root, new Set(HAND_CODED_POSTS.map((post) => post.href)));
  for (const [route, versions] of posts) pages.set(route, [...new Set(versions)].sort().join("\n"));

  const append = (route: string, content: string): void => {
    const page = pages.get(route);
    if (page === undefined) throw new Error(`page-dates: ${route} has no page file`);
    pages.set(route, `${page}\n${content}`);
  };

  // The blog index lists every post by title.
  const titles = [...posts].map(
    ([route, versions]) =>
      `${route}|${/<title>[\s\S]*?<\/title>/.exec([...versions].sort()[0])?.[0] ?? ""}`,
  );
  append("/blog", [...titles.sort(), JSON.stringify(HAND_CODED_POSTS)].join("\n"));

  // The tools hubs print their department's menu and its tool cards.
  for (const route of TOOL_HUBS) {
    const department = route === "/tools" ? null : route.slice("/tools/".length);
    const menu =
      department === null
        ? TOOLS_MENU.departments
        : TOOLS_MENU.departments.filter((entry) => entry.href === route);
    append(route, `${JSON.stringify(menu)}\n${toolCards(root, department)}`);
  }

  // shortSummary is on no page, so it is left out.
  const termContent = (term: GlossaryTerm): string => JSON.stringify({ ...term, shortSummary: undefined });
  for (const term of GLOSSARY_TERMS) pages.set(`/glossary/${term.slug}`, termContent(term));
  // The A terms are on /glossary. The other letter pages are noindex and not in the sitemap, so
  // they have no date.
  const aTerms = groupByLetter([...GLOSSARY_TERMS]).get(DEFAULT_LETTER) ?? [];
  append("/glossary", aTerms.map(termContent).join("\n"));
  // /glossary also lists every term by name.
  append("/glossary", GLOSSARY_TERMS.map((term) => `${term.slug}|${term.title}`).sort().join("\n"));

  return pages;
}

/** Today where the business is, so an evening edit is not dated tomorrow. */
function today(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date());
}

function readDates(root: string): PageDates {
  const file = join(root, DATES_FILE);
  return existsSync(file) ? (JSON.parse(readFileSync(file, "utf8")) as PageDates) : {};
}

export function writeDates(root: string, dates: PageDates): void {
  const sorted = Object.fromEntries(Object.entries(dates).sort(([a], [b]) => (a < b ? -1 : 1)));
  const lines = Object.entries(sorted).map(
    ([route, entry]) => `  ${JSON.stringify(route)}: ${JSON.stringify(entry)}`,
  );
  writeFileSync(join(root, DATES_FILE), `{\n${lines.join(",\n")}\n}\n`);
}

async function main(): Promise<void> {
  const root = process.cwd();
  const pages = await collectPages(root);
  const recorded = readDates(root);
  const removed = Object.keys(recorded).filter((route) => !pages.has(route));
  const changed = [...pages].filter(([route, content]) => recorded[route]?.hash !== fingerprint(content));

  if (process.argv.includes("--write")) {
    const date = today();
    const next: PageDates = {};
    for (const [route, content] of pages) {
      const hash = fingerprint(content);
      next[route] = recorded[route]?.hash === hash ? recorded[route] : { date, hash };
    }
    writeDates(root, next);
    for (const [route] of changed) console.log(`  ${date} ${route}`);
    console.log(
      `dates: ${changed.length} of ${pages.size} pages dated ${date}, ${removed.length} removed, the rest unchanged.`,
    );
    return;
  }

  if (changed.length > 0 || removed.length > 0) {
    console.error(`check:dates found ${changed.length + removed.length} page(s) out of step with ${DATES_FILE}:`);
    for (const [route] of changed) {
      console.error(`  ${route} ${recorded[route] ? `changed since ${recorded[route].date}` : "has no date"}`);
    }
    for (const route of removed) console.error(`  ${route} is recorded but is not a page`);
    console.error("Run npm run dates and commit the file.");
    process.exit(1);
  }
  console.log(`check:dates ok: ${pages.size} pages, every date matches its content.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
