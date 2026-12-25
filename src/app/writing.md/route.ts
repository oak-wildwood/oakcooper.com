import { notFound } from "next/navigation";
import { getArticles } from "@/lib/articles";
import { buildWritingMarkdown, markdownResponse } from "@/lib/markdown";

export const dynamic = "force-static";

export async function GET() {
  const articles = await getArticles();
  // Same rule as the page: no index until something is published.
  if (articles.length === 0) notFound();
  return markdownResponse(buildWritingMarkdown(articles), "/writing");
}
