import Link from "next/link";
import { formatDate, type ArticleMeta } from "@/lib/article-meta";

/** One article in a list: the home page's Writing section and /writing. */
export function ArticleRow({ article }: { article: ArticleMeta }) {
  return (
    <li className="border-b border-line-800">
      <Link
        href={`/writing/${article.slug}`}
        className="group grid grid-cols-[minmax(0,1fr)_2rem] gap-x-6 gap-y-2 py-7.5 sm:grid-cols-[7.5rem_minmax(0,1fr)_2rem]"
      >
        <time
          dateTime={article.date}
          className="col-span-2 font-mono text-label tracking-[0.15em] text-paper-faint sm:col-span-1 sm:pt-2"
        >
          {formatDate(article.date).toUpperCase()}
        </time>
        <span className="flex flex-col gap-2.5">
          <span className="text-[clamp(1.5rem,2.4vw,1.875rem)] font-medium leading-[1.15] tracking-[-0.025em] text-paper transition-colors group-hover:text-gold">
            {article.title}
          </span>
          <span className="max-w-[52ch] font-read text-[17px] font-light leading-relaxed text-paper-mute">
            {article.summary}
          </span>
          <span className="mt-1 font-mono text-[11.5px] tracking-[0.15em] text-paper-faint">
            {article.readingMinutes} MIN READ
            {article.draft && <span className="ml-3 text-gold">DRAFT</span>}
          </span>
        </span>
        <span
          aria-hidden="true"
          className="pt-1 text-[22px] text-gold transition-transform group-hover:translate-x-1"
        >
          →
        </span>
      </Link>
    </li>
  );
}
