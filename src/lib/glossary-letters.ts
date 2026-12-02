import type { GlossaryTerm } from "@/types/glossary";

/**
 * How the glossary index splits its terms into letter pages. The index renders these pages and
 * the sitemap lists them, so both read the grouping from here and cannot disagree about which
 * letter pages exist.
 */

/** Terms that do not start with a letter collect here, sorted last. */
export const NON_ALPHA_KEY = "#";
export const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
export const DEFAULT_LETTER = "A";

function bucketKey(term: GlossaryTerm): string {
  const first = term.title.trim().charAt(0).toUpperCase();
  return first >= "A" && first <= "Z" ? first : NON_ALPHA_KEY;
}

export function groupByLetter(terms: GlossaryTerm[]): Map<string, GlossaryTerm[]> {
  const groups = new Map<string, GlossaryTerm[]>();

  for (const term of terms) {
    const key = bucketKey(term);
    const bucket = groups.get(key);
    if (bucket) {
      bucket.push(term);
    } else {
      groups.set(key, [term]);
    }
  }

  for (const bucket of groups.values()) {
    bucket.sort((a, b) => a.title.localeCompare(b.title));
  }

  return groups;
}

/** "#" cannot sit in an address, so its page is /glossary/letter/0-9. */
const NON_ALPHA_SEGMENT = "0-9";

/** The address segment of a letter page: b for B, 0-9 for #. */
export function letterSegment(letter: string): string {
  return letter === NON_ALPHA_KEY ? NON_ALPHA_SEGMENT : letter.toLowerCase();
}

/** The letter a segment stands for, or null when the segment is not one letterSegment writes. */
export function letterFromSegment(segment: string): string | null {
  if (segment === NON_ALPHA_SEGMENT) return NON_ALPHA_KEY;
  return /^[a-z]$/.test(segment) ? segment.toUpperCase() : null;
}

/**
 * A is the bare /glossary; every other letter has a page of its own, built once with the site.
 * The letter was once a query string (/glossary?letter=B), which made Vercel build the page on
 * every request; next.config.ts moves those old addresses here.
 */
export function letterHref(letter: string): string {
  return letter === DEFAULT_LETTER ? "/glossary" : `/glossary/letter/${letterSegment(letter)}`;
}
