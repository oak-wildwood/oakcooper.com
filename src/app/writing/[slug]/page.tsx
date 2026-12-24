import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AuthorBlock } from "@/components/AuthorBlock";
import { JsonLd } from "@/components/JsonLd";
import { ShareButton } from "@/components/ShareButton";
import { formatDate, getArticle, getArticles } from "@/lib/articles";
import { articleJsonLd } from "@/lib/json-ld";
import { SITE_URL } from "@/lib/site";

// Every article is prerendered at build time; any other slug is a 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getArticles()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/writing/[slug]">): Promise<Metadata> {
  const article = await getArticle((await params).slug);
  if (!article) return {};
  const url = `/writing/${article.slug}`;
  return {
    title: `${article.title} — Oak Cooper`,
    description: article.summary,
    alternates: { canonical: url, types: { "text/markdown": `${url}.md` } },
    // The share image comes from opengraph-image.tsx beside this file.
    openGraph: {
      type: "article",
      url,
      title: article.title,
      description: article.summary,
      siteName: "Oak Cooper",
      publishedTime: article.date,
      authors: ["Oak Cooper"],
      tags: article.tags,
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function ArticlePage({
  params,
}: PageProps<"/writing/[slug]">) {
  const article = await getArticle((await params).slug);
  if (!article) notFound();
  const { Body } = article;

  return (
    <main className="mx-auto max-w-[1600px] section-x pt-32 pb-24 lg:pt-40">
      <JsonLd data={articleJsonLd(article)} />
      <article className="mx-auto max-w-[680px]">
        {article.draft && (
          <p className="mb-10 border border-dashed border-line-600 px-4 py-3 font-mono text-label tracking-[0.12em] text-paper-faint">
            DRAFT · ONLY VISIBLE LOCALLY AND ON PREVIEW DEPLOYMENTS
          </p>
        )}
        <header>
          <p className="label">
            <Link href="/writing" className="hover:text-gold">
              WRITING
            </Link>
            &nbsp;/&nbsp;
            <time dateTime={article.date}>
              {formatDate(article.date).toUpperCase()}
            </time>
            &nbsp;·&nbsp;{article.readingMinutes} MIN READ
          </p>
          <div className="mt-5 h-0.5 w-11 bg-gold" />
          <h1 className="mt-7 text-[clamp(2.5rem,5.5vw,4rem)] font-medium leading-[1] tracking-[-0.045em]">
            {article.title}
          </h1>
          <p className="mt-6 font-read text-[22px] font-light leading-[1.5] text-paper-dim">
            {article.summary}
          </p>
        </header>

        <div className="article-body mt-12 border-t border-line-800 pt-10">
          <Body />
        </div>

        <div className="mt-14 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-4">
          {article.tags.length > 0 ? (
            <p className="flex flex-wrap gap-x-3 gap-y-2 font-mono text-label tracking-[0.15em]">
              <span className="text-paper-faint">FILED UNDER</span>
              {article.tags.map((tag) => (
                <span key={tag} className="text-paper-dim">
                  {tag.toUpperCase()}
                </span>
              ))}
            </p>
          ) : (
            <span />
          )}
          <ShareButton
            url={`${SITE_URL}/writing/${article.slug}`}
            title={article.title}
            text={article.summary}
          />
        </div>

        <AuthorBlock />

        <nav
          aria-label="More writing"
          className="mt-20 flex flex-wrap justify-between gap-4 border-t border-line-800 pt-7"
        >
          <Link
            href="/writing"
            className="hit-area border-b border-gold pb-1 font-mono text-xs font-semibold tracking-[0.16em] text-gold"
          >
            ← ALL WRITING
          </Link>
          <Link
            href="/"
            className="hit-area border-b border-gold pb-1 font-mono text-xs font-semibold tracking-[0.16em] text-gold"
          >
            OAKCOOPER.COM HOME
          </Link>
        </nav>
      </article>
    </main>
  );
}
