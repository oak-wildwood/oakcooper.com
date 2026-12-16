import { describe, expect, it } from "vitest";
import type { ArticleMeta } from "./article-meta";
import { buildFeed } from "./feed";

const article: ArticleMeta = {
  slug: "a-post",
  title: "Tabs & <spaces>",
  summary: 'He said "no".',
  date: "2026-12-16",
  tags: ["PDF", "R&D"],
  draft: false,
  readingMinutes: 4,
};

describe("buildFeed", () => {
  const xml = buildFeed([article], "https://example.com");

  it("links each item to its canonical URL", () => {
    expect(xml).toContain("<link>https://example.com/writing/a-post</link>");
    expect(xml).toContain(
      '<guid isPermaLink="true">https://example.com/writing/a-post</guid>',
    );
  });

  it("escapes text so titles can't break the XML", () => {
    expect(xml).toContain("<title>Tabs &amp; &lt;spaces&gt;</title>");
    expect(xml).toContain("<description>He said &quot;no&quot;.</description>");
    expect(xml).toContain("<category>R&amp;D</category>");
  });

  it("dates items in RFC 822", () => {
    expect(xml).toContain("<pubDate>Wed, 16 Dec 2026 00:00:00 GMT</pubDate>");
  });

  it("is a valid empty channel with no articles", () => {
    const empty = buildFeed([], "https://example.com");
    expect(empty).not.toContain("<item>");
    expect(empty).not.toContain("lastBuildDate");
    expect(empty).toContain("</channel>");
  });
});
