import { getArticles } from "@/lib/articles";
import { buildProfileMarkdown, markdownResponse } from "@/lib/markdown";

export const dynamic = "force-static";

export async function GET() {
  return markdownResponse(buildProfileMarkdown(await getArticles()), "/");
}
