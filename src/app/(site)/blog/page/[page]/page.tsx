import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogIndex, blogIndexMetadata } from "../../blog-index";
import { getTotalPages } from "../../pagination";

/**
 * Every page of the blog index after the first, each built once with the site. Page 1 is /blog
 * itself, and any other address here answers 404 without running anything.
 */
export const dynamicParams = false;

type BlogPageNumberProps = Readonly<{ params: Promise<{ page: string }> }>;

export function generateStaticParams(): Array<{ page: string }> {
  return Array.from({ length: getTotalPages() - 1 }, (_, index) => ({ page: String(index + 2) }));
}

async function pageNumber(params: BlogPageNumberProps["params"]): Promise<number> {
  const { page } = await params;
  const number = /^[1-9]\d*$/.test(page) ? Number(page) : Number.NaN;
  if (!(number >= 2 && number <= getTotalPages())) notFound();
  return number;
}

export async function generateMetadata({ params }: BlogPageNumberProps): Promise<Metadata> {
  return blogIndexMetadata(await pageNumber(params));
}

export default async function BlogPageNumber({ params }: BlogPageNumberProps) {
  return <BlogIndex page={await pageNumber(params)} />;
}
