import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/articles";
import { RESUMES } from "@/lib/resume";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getArticles();
  return [
    { url: SITE_URL },
    ...RESUMES.map(({ href }) => ({ url: `${SITE_URL}${href}` })),
    ...(articles.length > 0
      ? [{ url: `${SITE_URL}/writing`, lastModified: articles[0].date }]
      : []),
    ...articles.map((a) => ({
      url: `${SITE_URL}/writing/${a.slug}`,
      lastModified: a.date,
    })),
  ];
}
