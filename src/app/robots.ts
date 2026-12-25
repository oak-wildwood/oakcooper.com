import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/**
 * Crawlers and opt-out tokens whose operators say they collect training data.
 * AI search and live lookups use other names (OAI-SearchBot, Claude-SearchBot,
 * Claude-User, PerplexityBot...), so blocking these doesn't hide the articles
 * from those. Google-Extended is the exception: it covers training and Gemini's
 * own lookups together. Google Search doesn't use it.
 */
const TRAINING_CRAWLERS = [
  "GPTBot",
  "ClaudeBot",
  "Google-Extended",
  "Applebot-Extended",
  "meta-externalagent",
  "Amazonbot",
  "CCBot",
  "Bytespider",
];

/**
 * Everyone may crawl the site, AI search included: being found is the point.
 * The articles are off limits for AI training. "/writing" covers the index, the
 * articles, their .md versions, the feed and their images.
 *
 * Content-Signal can't be limited to a path, so for crawlers not named above
 * ai-train=no applies to the whole site.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        other: { "Content-Signal": "search=yes, ai-input=yes, ai-train=no" },
      },
      { userAgent: TRAINING_CRAWLERS, allow: "/", disallow: "/writing" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
