import { describe, expect, it } from "vitest";
import {
  countWords,
  draftsVisible,
  parseArticleMeta,
  visibleArticles,
} from "./article-meta";

const valid = {
  title: "Resume PDFs vs. the parsers",
  summary: "What five PDF text extractors did to one resume.",
  date: "2026-12-16",
  tags: ["PDF"],
};

describe("parseArticleMeta", () => {
  it("reads valid frontmatter and defaults draft to false", () => {
    const meta = parseArticleMeta("resume-pdfs", valid, 1150);
    expect(meta).toMatchObject({
      slug: "resume-pdfs",
      draft: false,
      readingMinutes: 5,
    });
  });

  it("accepts a date YAML parsed into a Date", () => {
    const meta = parseArticleMeta(
      "a",
      { ...valid, date: new Date("2026-12-16") },
      10,
    );
    expect(meta.date).toBe("2026-12-16");
  });

  it("names the file and field when something is missing", () => {
    expect(() => parseArticleMeta("a", { ...valid, summary: "" }, 10)).toThrow(
      'src/content/writing/a.mdx: "summary" is required',
    );
    expect(() =>
      parseArticleMeta("a", { ...valid, date: "Dec 16" }, 10),
    ).toThrow("YYYY-MM-DD");
    expect(() => parseArticleMeta("a", { ...valid, draft: "yes" }, 10)).toThrow(
      '"draft" must be true or false',
    );
    expect(() => parseArticleMeta("a", undefined, 10)).toThrow(
      "missing frontmatter",
    );
  });

  it("rejects file names that would make bad URLs", () => {
    expect(() => parseArticleMeta("My Post", valid, 10)).toThrow("lowercase");
  });
});

describe("draftsVisible", () => {
  it("shows drafts in dev and on previews, never in production", () => {
    expect(draftsVisible({ NODE_ENV: "development" })).toBe(true);
    expect(
      draftsVisible({ NODE_ENV: "production", VERCEL_ENV: "preview" }),
    ).toBe(true);
    expect(
      draftsVisible({ NODE_ENV: "production", VERCEL_ENV: "production" }),
    ).toBe(false);
    expect(draftsVisible({ NODE_ENV: "production" })).toBe(false);
    expect(draftsVisible({ NODE_ENV: "production", SHOW_DRAFTS: "1" })).toBe(
      true,
    );
  });
});

describe("visibleArticles", () => {
  const a = parseArticleMeta("older", { ...valid, date: "2026-01-01" }, 10);
  const b = parseArticleMeta("newer", { ...valid, date: "2026-06-01" }, 10);
  const d = parseArticleMeta("draft", { ...valid, draft: true }, 10);

  it("sorts newest first and hides drafts unless shown", () => {
    expect(visibleArticles([a, d, b], false).map((x) => x.slug)).toEqual([
      "newer",
      "older",
    ]);
    expect(visibleArticles([a, d, b], true).map((x) => x.slug)).toEqual([
      "draft",
      "newer",
      "older",
    ]);
  });
});

describe("countWords", () => {
  it("skips frontmatter, code blocks, comments and tags", () => {
    const src = `---\ntitle: x\n---\n\nTwo words.\n\n\`\`\`sh\nnot counted\n\`\`\`\n{/* nor this */}\n<Carousel />\n`;
    expect(countWords(src)).toBe(2);
  });

  it("keeps prose that happens to contain < and >", () => {
    expect(countWords("latency < 50ms and size > 1MB")).toBe(5);
  });
});
