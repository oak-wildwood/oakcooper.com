import { describe, expect, it } from "vitest";
import type { ArticleMeta } from "./article-meta";
import { articleJsonLd, profileJsonLd } from "./json-ld";
import {
  buildArticleMarkdown,
  buildLlmsTxt,
  buildProfileMarkdown,
} from "./markdown";
import { AVAILABILITY, PROFILE, ROLES } from "./resume";

const article: ArticleMeta = {
  slug: "a-post",
  title: "A post",
  summary: "What happened.",
  date: "2026-12-16",
  tags: ["PDF"],
  draft: false,
  readingMinutes: 4,
};

describe("agent-facing text", () => {
  it("states availability in every place an agent might land", () => {
    expect(buildLlmsTxt([])).toContain(AVAILABILITY.statement);
    expect(buildProfileMarkdown([])).toContain(AVAILABILITY.statement);
    expect(buildArticleMarkdown(article, "Body")).toContain(
      AVAILABILITY.statement,
    );
    expect(profileJsonLd().mainEntity.seeks).toMatchObject({
      description: AVAILABILITY.statement,
    });
  });

  // The site deliberately has no mailto: it's a scraper target.
  it("never publishes the email address", () => {
    const all = [
      buildLlmsTxt([article]),
      buildProfileMarkdown([article]),
      buildArticleMarkdown(article, "Body"),
      JSON.stringify([profileJsonLd(), articleJsonLd(article)]),
    ].join("\n");
    expect(all).not.toContain(PROFILE.email);
  });

  it("covers every role, and leaves out Writing with nothing published", () => {
    const profile = buildProfileMarkdown([]);
    for (const { company } of ROLES) expect(profile).toContain(company);
    expect(profile).not.toContain("## Writing");
    expect(buildLlmsTxt([])).not.toContain("## Writing");
    expect(buildLlmsTxt([article])).toContain(
      "https://oakcooper.com/writing/a-post.md",
    );
  });
});

describe("buildArticleMarkdown", () => {
  it("drops frontmatter and MDX comments, and makes links absolute", () => {
    const md = buildArticleMarkdown(
      article,
      "---\ntitle: A post\ndraft: false\n---\n\nHi {/* note */}\n\n![Shelf](/writing/shelf.png) [out](https://example.com)\n",
    );
    expect(md).not.toContain("draft: false");
    expect(md).not.toContain("note");
    expect(md).toContain("![Shelf](https://oakcooper.com/writing/shelf.png)");
    expect(md).toContain("[out](https://example.com)");
  });
});
