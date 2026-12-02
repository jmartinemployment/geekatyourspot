import type { Metadata } from "next";
import { BlogIndex, blogIndexMetadata } from "./blog-index";

/** The blog's first page: the newest posts. */
export const metadata: Metadata = blogIndexMetadata(1);

export default function BlogPage() {
  return <BlogIndex page={1} />;
}
