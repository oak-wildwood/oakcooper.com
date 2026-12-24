import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleRow } from "@/components/ArticleRow";
import { getArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Writing — Oak Cooper",
  description:
    "Short pieces on things I tested, measured or got wrong, written up so the next person doesn't have to.",
  alternates: {
    canonical: "/writing",
    types: {
      "application/rss+xml": "/writing/feed.xml",
      "text/markdown": "/writing.md",
    },
  },
};

export default async function WritingIndex() {
  const articles = await getArticles();
  // Nothing published yet: the section stays invisible, so no empty page.
  if (articles.length === 0) notFound();

  return (
    <main className="mx-auto max-w-[1600px] section-x pt-32 pb-24 lg:pt-40">
      <div className="mx-auto max-w-[860px]">
        <span className="label">WRITING</span>
        <div className="mt-5 h-0.5 w-11 bg-gold" />
        <h1 className="mt-7 max-w-[16ch] text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[0.95] tracking-[-0.045em]">
          Notes from the work.
        </h1>
        <p className="mt-7 max-w-[48ch] font-read text-[18px] font-light leading-relaxed text-paper-mute">
          Short pieces on things I tested, measured or got wrong, written up so
          the next person doesn&rsquo;t have to.
        </p>

        <ul className="mt-14 border-t border-line-700">
          {articles.map((article) => (
            <ArticleRow key={article.slug} article={article} />
          ))}
        </ul>
      </div>
    </main>
  );
}
