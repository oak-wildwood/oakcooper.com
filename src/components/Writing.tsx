import Link from "next/link";
import { ArticleRow } from "@/components/ArticleRow";
import { getArticles } from "@/lib/articles";

/**
 * The home page's pointer to /writing: the latest few articles. Sits after
 * Work so the claim and the record still come first, and before
 * Recommendations so those stay right above Contact. Renders nothing until an
 * article is published.
 */
export async function Writing() {
  const latest = (await getArticles()).slice(0, 3);
  if (latest.length === 0) return null;

  return (
    <section
      id="writing"
      aria-labelledby="writing-heading"
      className="border-t border-line-700 bg-ink-800"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-12 gap-x-6 gap-y-12 section-x py-16 lg:py-24">
        <div className="col-span-12 lg:col-span-5">
          <span className="label">06 &nbsp;/&nbsp; WRITING</span>
          <div className="mt-5 h-0.5 w-11 bg-gold" />
          <h2
            id="writing-heading"
            className="mt-7 max-w-[14ch] text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[0.95] tracking-[-0.045em]"
          >
            Notes from the work.
          </h2>
          <p className="mt-7 max-w-[40ch] font-read text-[18px] font-light leading-relaxed text-paper-mute">
            Short pieces on things I tested, measured or got wrong, written up
            so the next person doesn&rsquo;t have to.
          </p>
        </div>

        <div className="col-span-12 lg:col-span-7 lg:pt-1.5">
          <ul className="border-t border-line-700">
            {latest.map((article) => (
              <ArticleRow key={article.slug} article={article} />
            ))}
          </ul>
          <div className="mt-7 flex justify-end">
            <Link
              href="/writing"
              className="hit-area border-b border-gold pb-1 font-mono text-xs font-semibold tracking-[0.16em] text-gold"
            >
              ALL WRITING &nbsp;→
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
