import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** Everyone may crawl everything, AI crawlers included: being found is the
 *  point. Content-Signal says the same for search results and AI answers; it
 *  takes no position on model training. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      other: { "Content-Signal": "search=yes, ai-input=yes" },
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
