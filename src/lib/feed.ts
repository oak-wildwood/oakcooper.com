import type { ArticleMeta } from "./article-meta";

const escapeXml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

/** RFC 822 date for RSS, from a YYYY-MM-DD date at midnight UTC. */
const rssDate = (date: string) => new Date(`${date}T00:00:00Z`).toUTCString();

/** An RSS 2.0 feed of the given articles, newest first as passed in. */
export function buildFeed(articles: ArticleMeta[], siteUrl: string): string {
  const index = `${siteUrl}/writing`;
  const items = articles
    .map((a) => {
      const url = `${index}/${a.slug}`;
      const tags = a.tags
        .map((t) => `\n      <category>${escapeXml(t)}</category>`)
        .join("");
      return `    <item>
      <title>${escapeXml(a.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${rssDate(a.date)}</pubDate>
      <description>${escapeXml(a.summary)}</description>${tags}
    </item>`;
    })
    .join("\n");
  const updated = articles[0]
    ? `\n    <lastBuildDate>${rssDate(articles[0].date)}</lastBuildDate>`
    : "";
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Oak Cooper — Writing</title>
    <link>${index}</link>
    <atom:link href="${index}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Short pieces from Oak Cooper on things tested, measured or got wrong.</description>
    <language>en</language>${updated}
${items}
  </channel>
</rss>
`;
}
