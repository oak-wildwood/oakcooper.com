import type { ComponentType } from "react";
import ResumePdfsVsTheParsers from "@/content/writing/resume-pdfs-vs-the-parsers";

/**
 * Articles for /writing. Metadata lives here so the index, the home page
 * section and each article page read one typed list; the body is a Server
 * Component in src/content/writing/.
 *
 * Provisional: the authoring format (MDX vs. Markdown, frontmatter) is still
 * being decided. This shape is enough to preview the layout for real.
 */
export type Article = {
  slug: string;
  title: string;
  /** One or two sentences: the index, the home page and link previews use it. */
  summary: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  readingMinutes: number;
  tags: string[];
  /** Drafts build in development only, so they never reach production. */
  draft?: boolean;
  Body: ComponentType;
};

const ARTICLES: Article[] = [
  {
    slug: "resume-pdfs-vs-the-parsers",
    title: "Resume PDFs vs. the parsers",
    summary: "What five PDF text extractors did to one resume.",
    date: "2026-12-14",
    readingMinutes: 5,
    tags: ["Resumes", "PDF"],
    Body: ResumePdfsVsTheParsers,
  },
];

const showDrafts = process.env.NODE_ENV === "development";

/** Newest first, drafts left out outside development. */
export const PUBLISHED_ARTICLES = ARTICLES.filter(
  (a) => showDrafts || !a.draft,
).sort((a, b) => b.date.localeCompare(a.date));

export function getArticle(slug: string): Article | undefined {
  return PUBLISHED_ARTICLES.find((a) => a.slug === slug);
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
