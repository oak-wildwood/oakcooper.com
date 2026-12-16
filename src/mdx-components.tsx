import type { ComponentPropsWithoutRef } from "react";
import type { MDXComponents } from "mdx/types";
import { ArticleImage } from "@/components/ArticleImage";

/**
 * Required by @next/mdx in the App Router. Article prose is styled by
 * `.article-body` in globals.css; this maps the two things Markdown can't
 * express on its own:
 *
 * - Callouts. `> [!aside] Title` (Obsidian syntax) arrives from
 *   @r4ai/remark-callout as a `div[data-callout]`; it renders as an <aside>,
 *   which globals.css sets in the margin on wide screens.
 * - Images. `![alt](src)` renders as a thumbnail that opens a lightbox.
 */
type DivProps = ComponentPropsWithoutRef<"div"> & {
  "data-callout"?: unknown;
  "data-callout-type"?: string;
};

const components: MDXComponents = {
  div: ({
    "data-callout": callout,
    "data-callout-type": type,
    ...props
  }: DivProps) =>
    callout === undefined ? (
      <div {...props} />
    ) : (
      <aside className="callout" data-callout-type={type} {...props} />
    ),
  img: ({ src, alt }: ComponentPropsWithoutRef<"img">) =>
    typeof src === "string" ? <ArticleImage src={src} alt={alt ?? ""} /> : null,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
