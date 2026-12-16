/**
 * The pure half of the articles pipeline: checking an article's frontmatter
 * and deciding what's visible. No file system or MDX imports, so it's unit
 * tested directly (article-meta.test.ts).
 */

export type ArticleMeta = {
  slug: string;
  title: string;
  /** One or two sentences: the index, the home page and link previews use it. */
  summary: string;
  /** YYYY-MM-DD. */
  date: string;
  tags: string[];
  draft: boolean;
  readingMinutes: number;
};

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const WORDS_PER_MINUTE = 230;

/**
 * Turns one file's frontmatter into ArticleMeta, or throws with a message
 * that names the file and the field, so a typo fails the build instead of
 * publishing a broken page.
 */
export function parseArticleMeta(
  slug: string,
  frontmatter: unknown,
  wordCount: number,
): ArticleMeta {
  const where = `src/content/writing/${slug}.mdx`;
  if (!SLUG.test(slug)) {
    throw new Error(`${where}: file names must be lowercase-with-hyphens`);
  }
  if (typeof frontmatter !== "object" || frontmatter === null) {
    throw new Error(`${where}: missing frontmatter (the --- block at the top)`);
  }
  const fm = frontmatter as Record<string, unknown>;

  const text = (field: string) => {
    const v = fm[field];
    if (typeof v !== "string" || v.trim() === "") {
      throw new Error(`${where}: "${field}" is required`);
    }
    return v.trim();
  };

  // YAML reads an unquoted 2026-12-14 as a Date; accept either form.
  const rawDate =
    fm.date instanceof Date ? fm.date.toISOString().slice(0, 10) : fm.date;
  if (typeof rawDate !== "string" || !DATE.test(rawDate)) {
    throw new Error(`${where}: "date" must be YYYY-MM-DD`);
  }

  const tags = fm.tags ?? [];
  if (!Array.isArray(tags) || !tags.every((t) => typeof t === "string")) {
    throw new Error(
      `${where}: "tags" must be a list of words, like [PDF, Resumes]`,
    );
  }

  if (fm.draft !== undefined && typeof fm.draft !== "boolean") {
    throw new Error(`${where}: "draft" must be true or false`);
  }

  return {
    slug,
    title: text("title"),
    summary: text("summary"),
    date: rawDate,
    tags,
    draft: fm.draft ?? false,
    readingMinutes: Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE)),
  };
}

/**
 * Drafts show while writing (next dev) and on Vercel preview deployments, never
 * on the production site. SHOW_DRAFTS=1 forces them on for a local build.
 */
export function draftsVisible(
  env: Record<string, string | undefined>,
): boolean {
  return (
    env.NODE_ENV === "development" ||
    env.VERCEL_ENV === "preview" ||
    env.SHOW_DRAFTS === "1"
  );
}

/** Newest first, drafts left out unless they're visible here. */
export function visibleArticles<T extends ArticleMeta>(
  all: T[],
  showDrafts: boolean,
): T[] {
  return all
    .filter((a) => showDrafts || !a.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** Words in an MDX file's prose, roughly: frontmatter, code and tags removed. */
export function countWords(source: string): number {
  const prose = source
    .replace(/^---[\s\S]*?\n---/, "")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    .replace(/<\/?[A-Za-z][^>]*>/g, " ");
  return prose.split(/\s+/).filter((w) => /\w/.test(w)).length;
}

/** "Dec 14, 2026". Parsed as UTC so the day never shifts by time zone. */
export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
