import { listEntries } from "@/lib/content-writer/content";
import { HAND_CODED_POSTS } from "@/data/blog/hand-coded-posts";

export type BlogIndexItem = {
  slug: string;
  href: string;
  title: string;
  excerpt: string;
  department: string;
  date: string | null;
};

export type BlogIndexData = {
  page: number;
  blogs: BlogIndexItem[];
};

/**
 * One featured post plus four rows of three. Tools and use cases are not blog
 * posts and no longer appear on this index, so a page is posts and nothing else.
 */
export const POSTS_PER_PAGE = 13;

function byDateDesc(a: BlogIndexItem, b: BlogIndexItem): number {
  const left = a.date ? Date.parse(a.date) : 0;
  const right = b.date ? Date.parse(b.date) : 0;
  if (right !== left) return right - left;
  return a.slug.localeCompare(b.slug);
}

function toBlogItems(): BlogIndexItem[] {
  const exported = listEntries("blog").map((entry) => ({
    slug: entry.href,
    href: entry.href,
    title: entry.headline || entry.title,
    excerpt: entry.excerpt,
    department: entry.department,
    date: entry.date,
  }));
  const handCoded = HAND_CODED_POSTS.map((post) => ({ slug: post.href, ...post }));
  return [...exported, ...handCoded].sort(byDateDesc);
}

/**
 * Page 1 is the bare /blog; every later page has an address of its own, built once with the site.
 * The page number was once a query string (/blog?page=2), which made Vercel build the page on every
 * request; next.config.ts moves those old addresses here.
 */
export function blogPageHref(page: number): string {
  return page <= 1 ? "/blog" : `/blog/page/${String(page)}`;
}

export function getTotalPages(): number {
  return Math.max(1, Math.ceil(toBlogItems().length / POSTS_PER_PAGE));
}

export function getBlogIndexPage(page: number): BlogIndexData {
  const all = toBlogItems();
  const totalPages = Math.max(1, Math.ceil(all.length / POSTS_PER_PAGE));
  const current = Math.min(Math.max(1, page), totalPages);
  const start = (current - 1) * POSTS_PER_PAGE;

  return {
    page: current,
    blogs: all.slice(start, start + POSTS_PER_PAGE),
  };
}
