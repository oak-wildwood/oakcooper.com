import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { cache } from "react";
import type { ComponentType } from "react";
import {
  countWords,
  draftsVisible,
  parseArticleMeta,
  visibleArticles,
  type ArticleMeta,
} from "@/lib/article-meta";

export { formatDate, type ArticleMeta } from "@/lib/article-meta";

/**
 * Articles are MDX files in src/content/writing/ — one file per article, its
 * file name is its URL. This module finds them, checks their frontmatter and
 * hides drafts; see src/content/writing/README.md for the writing workflow.
 *
 * Runs at build time only: every /writing page is prerendered.
 */
const DIR = path.join(process.cwd(), "src/content/writing");

async function loadAll(): Promise<ArticleMeta[]> {
  const files = (await readdir(DIR)).filter((f) => f.endsWith(".mdx"));
  return Promise.all(
    files.map(async (file) => {
      const slug = file.replace(/\.mdx$/, "");
      const [source, mod] = await Promise.all([
        readFile(path.join(DIR, file), "utf8"),
        import(`@/content/writing/${slug}.mdx`),
      ]);
      return parseArticleMeta(slug, mod.frontmatter, countWords(source));
    }),
  );
}

/** Visible articles, newest first. Cached per request/build pass. */
export const getArticles = cache(async (): Promise<ArticleMeta[]> =>
  visibleArticles(await loadAll(), draftsVisible(process.env)),
);

/** An article's MDX source, frontmatter included. Undefined if not visible. */
export async function getArticleSource(slug: string) {
  const meta = (await getArticles()).find((a) => a.slug === slug);
  if (!meta) return undefined;
  return {
    meta,
    source: await readFile(path.join(DIR, `${slug}.mdx`), "utf8"),
  };
}

export async function getArticle(slug: string) {
  const meta = (await getArticles()).find((a) => a.slug === slug);
  if (!meta) return undefined;
  const mod = await import(`@/content/writing/${slug}.mdx`);
  return { ...meta, Body: mod.default as ComponentType };
}
