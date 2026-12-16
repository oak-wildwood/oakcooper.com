import { getArticles } from "@/lib/articles";
import { buildFeed } from "@/lib/feed";
import { SITE_URL } from "@/lib/site";

// Built once at build time, like every other /writing page.
export const dynamic = "force-static";

export async function GET() {
  return new Response(buildFeed(await getArticles(), SITE_URL), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
