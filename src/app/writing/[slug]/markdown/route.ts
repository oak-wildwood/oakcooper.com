import { notFound } from "next/navigation";
import { getArticles, getArticleSource } from "@/lib/articles";
import { buildArticleMarkdown, markdownResponse } from "@/lib/markdown";

// Served as /writing/<slug>.md through a rewrite in next.config.ts.
export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getArticles()).map(({ slug }) => ({ slug }));
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/writing/[slug]/markdown">,
) {
  const { slug } = await params;
  const article = await getArticleSource(slug);
  if (!article) notFound();
  return markdownResponse(
    buildArticleMarkdown(article.meta, article.source),
    `/writing/${slug}`,
  );
}
