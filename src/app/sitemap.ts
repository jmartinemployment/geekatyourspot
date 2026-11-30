import path from "node:path";
import type { MetadataRoute } from "next";
import { listEntries } from "@/lib/content-writer/content";
import { getAllGlossaryTerms } from "@/lib/glossary";
import { DEFAULT_LETTER, groupByLetter, letterHref } from "@/lib/glossary-letters";
import { staticRoutes } from "@/lib/seo/static-routes";
import pageDates from "@/data/seo/page-dates.json";

const BASE_URL = "https://geekatyourspot.com";
const APP_DIR = path.join(process.cwd(), "src", "app");
const PAGE_DATES: Readonly<Record<string, { date: string }>> = pageDates;

/**
 * The day the page's content last changed, from src/data/seo/page-dates.json. It is never the build
 * time, which would mark every page as modified on every deploy. scripts/page-dates.ts keeps the
 * file, and npm run build fails when a date is older than the content it belongs to.
 */
function lastModified(route: string): string {
  const entry = PAGE_DATES[route];
  if (!entry) throw new Error(`sitemap: ${route} has no date; run npm run dates`);
  return entry.date;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = staticRoutes(APP_DIR).map(({ route }) => ({
    url: `${BASE_URL}${route === "/" ? "" : route}`,
    lastModified: lastModified(route),
    changeFrequency: "monthly" as const,
    priority: route === "/" ? 1 : route.split("/").length <= 2 ? 0.8 : 0.6,
  }));

  const posts = listEntries("blog").map((post) => ({
    url: `${BASE_URL}${post.href}`,
    lastModified: lastModified(post.href),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const glossaryTerms = await getAllGlossaryTerms();
  const glossaryPages = glossaryTerms.map((term) => ({
    url: `${BASE_URL}/glossary/${term.slug}`,
    lastModified: lastModified(`/glossary/${term.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  // Letters past A each have their own page and canonical; A is the bare /glossary, listed above.
  const letterPages = [...groupByLetter(glossaryTerms).keys()]
    .filter((letter) => letter !== DEFAULT_LETTER)
    .map((letter) => ({
      url: `${BASE_URL}${letterHref(letter)}`,
      lastModified: lastModified(letterHref(letter)),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    }));

  return [...pages, ...posts, ...glossaryPages, ...letterPages].sort((a, b) =>
    a.url.localeCompare(b.url),
  );
}
