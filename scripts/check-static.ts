/**
 * Fails the build when a page would run code on Vercel for each visit, or rebuild itself on a timer.
 *
 * Why: on 2 December 2026 Vercel switched off every project on the account for going over the free
 * plan's Fast Origin Transfer, and this site was 95% of it. Its visitors were not the cause; robots
 * reading pages that Vercel built on every request were. The blog and glossary lists took their page
 * from the query string, and the 357 glossary terms rebuilt every hour. All of it is built once now,
 * and this check keeps it that way.
 *
 * Read after `next build`, from the build's own record of how each route is served:
 * - every page and file is built once (`initialRevalidateSeconds: false`, no timer);
 * - every route with a [segment] lists all its addresses at build time (`fallback: false`), so an
 *   unknown address answers 404 without running anything;
 * - the only routes that run per request are the ones listed below, each with its reason.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

/** The routes allowed to run code per request, and why each must. */
const RUNS_PER_REQUEST: ReadonlyMap<string, string> = new Map([
  ["/api/pulse", "the visitor beacon; it answers 204 with no body"],
  ["/api/calendar/available-slots", "the booking calendar's open times, which change by the minute"],
  ["/api/gone", "the 410 answer for removed addresses; one line of text"],
  ["/api/revalidate", "the publishing system's cache call; refused without its secret"],
  ["/booking-confirmed", "shows one visitor their own booking from their cookie; never indexed"],
  ["/assessment/results/[id]", "renders one visitor's personalized AI Readiness report by UUID; never indexed"],
  ["/assessment/unsubscribe", "validates a visitor's unsubscribe token from the query string; never indexed"],
  ["/api/assessment", "submits a completed assessment and proxies scoring to GeekBackend"],
  ["/api/assessment/[id]", "fetches one visitor's saved assessment report by UUID"],
  ["/api/assessment/[id]/track-click", "records a report CTA click event for one assessment"],
  ["/api/assessment/[id]/email", "queues the visitor's personalized report email"],
  ["/api/assessment/unsubscribe", "processes a one-click assessment email unsubscribe token"],
]);

type PrerenderRoute = { initialRevalidateSeconds?: number | false };
type DynamicRoute = { fallback?: string | false | null };
type PrerenderManifest = {
  version: number;
  routes: Record<string, PrerenderRoute>;
  dynamicRoutes: Record<string, DynamicRoute>;
};

function readJson<T>(file: string): T {
  try {
    return JSON.parse(readFileSync(file, "utf8")) as T;
  } catch (error) {
    throw new Error(`check:static could not read ${file}; run next build first. ${String(error)}`);
  }
}

const buildDir = join(process.cwd(), ".next");
const prerender = readJson<PrerenderManifest>(join(buildDir, "prerender-manifest.json"));
const appRoutes = readJson<Record<string, string>>(join(buildDir, "app-path-routes-manifest.json"));

if (prerender.version !== 4 || !prerender.routes || !prerender.dynamicRoutes) {
  throw new Error(
    `check:static: prerender-manifest.json is version ${String(prerender.version)}, not the version 4 this check reads. ` +
      "Read the new format before trusting this check.",
  );
}

const findings: string[] = [];

for (const [address, route] of Object.entries(prerender.routes)) {
  if (route.initialRevalidateSeconds !== false) {
    findings.push(
      `${address} rebuilds itself every ${String(route.initialRevalidateSeconds)} seconds. Remove its revalidate.`,
    );
  }
}

for (const [pattern, route] of Object.entries(prerender.dynamicRoutes)) {
  if (route.fallback !== false) {
    findings.push(
      `${pattern} builds an unlisted address on request. Set dynamicParams = false and list every address in generateStaticParams.`,
    );
  }
}

const routes = new Set(Object.values(appRoutes));
for (const route of routes) {
  const builtOnce = route in prerender.routes || route in prerender.dynamicRoutes;
  if (!builtOnce && !RUNS_PER_REQUEST.has(route)) {
    findings.push(
      `${route} runs on every request. Build it once (no searchParams, cookies or headers in the page), or list it in RUNS_PER_REQUEST with the reason it must run.`,
    );
  }
}

for (const route of RUNS_PER_REQUEST.keys()) {
  if (!routes.has(route)) {
    findings.push(`${route} is listed in RUNS_PER_REQUEST but no longer exists. Remove it from the list.`);
  } else if (route in prerender.routes || route in prerender.dynamicRoutes) {
    findings.push(`${route} is listed in RUNS_PER_REQUEST but is built once now. Remove it from the list.`);
  }
}

if (findings.length > 0) {
  console.error(`check:static found ${String(findings.length)} route(s) that would run on Vercel for each visit:`);
  for (const finding of findings) console.error(`  ${finding}`);
  process.exit(1);
}

console.log(
  `check:static: ${String(Object.keys(prerender.routes).length)} addresses built once, ` +
    `${String(RUNS_PER_REQUEST.size)} routes run per request, each for its listed reason.`,
);
