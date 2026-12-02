import "react";

// impact.com's site verification tag carries its token in a `value` attribute rather than
// `content`. HTML does not define `value` on <meta>, so React's types leave it out; React still
// renders it. This lets the root layout emit the tag exactly as impact.com issued it.
declare module "react" {
  interface MetaHTMLAttributes<T> {
    value?: string | undefined;
  }
}
