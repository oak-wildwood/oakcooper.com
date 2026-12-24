import { getArticles } from "@/lib/articles";
import { buildLlmsTxt } from "@/lib/markdown";

export const dynamic = "force-static";

export async function GET() {
  return new Response(buildLlmsTxt(await getArticles()), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
