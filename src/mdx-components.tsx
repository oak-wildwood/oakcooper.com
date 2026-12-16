import type { MDXComponents } from "mdx/types";

/**
 * Required by @next/mdx in the App Router. Article prose is styled by
 * `.article-body` in globals.css, so plain elements need no mapping here;
 * components that articles can use (a carousel, a figure) get added below.
 */
const components: MDXComponents = {};

export function useMDXComponents(): MDXComponents {
  return components;
}
