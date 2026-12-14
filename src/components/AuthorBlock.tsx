import Link from "next/link";
import { PROFILE, RESUMES } from "@/lib/resume";

/**
 * Ends every article. Most readers arrive from a LinkedIn post and never see
 * the home page, so this is where a think piece turns into a look at the work.
 */
export function AuthorBlock() {
  const resume = RESUMES[0];
  return (
    <aside
      aria-labelledby="author-heading"
      className="mt-16 border-t border-line-700 pt-10"
    >
      <span className="label">WRITTEN BY</span>
      <h2
        id="author-heading"
        className="mt-5 text-[40px] font-medium leading-none tracking-[-0.04em]"
      >
        {PROFILE.name}
      </h2>
      <p className="mt-2 font-mono text-xs tracking-[0.15em] text-paper-dim">
        {PROFILE.title.toUpperCase()}
      </p>
      <div
        className="mt-5.5 h-[3px] w-14 bg-gold"
        style={{ boxShadow: "0 0 10px rgba(232,201,140,.5)" }}
      />
      <p className="mt-5.5 max-w-[52ch] font-read text-lg font-light leading-[1.65] text-paper-dim">
        I build the UI, and I own whether it works for the user once it ships.
        Twenty-five years in software, from .NET backends to Angular, Vue and
        NestJS.
      </p>
      {PROFILE.available && (
        <div className="mt-5.5 flex items-center gap-2.5">
          <span
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
            style={{ boxShadow: "0 0 7px rgba(232,201,140,.8)" }}
          />
          <span className="font-mono text-label font-semibold tracking-[0.18em] text-gold">
            OPEN TO WORK · REMOTE · FULL-TIME OR CONTRACT
          </span>
        </div>
      )}
      <div className="mt-7.5 flex flex-wrap gap-2.5">
        <Link
          href="/#work"
          className="inline-flex h-11.5 items-center bg-gold px-5.5 font-mono text-xs font-semibold tracking-[0.13em] text-ink-800 transition-colors hover:bg-gold-bright"
        >
          SEE MY WORK
        </Link>
        <a
          href={resume.href}
          download={resume.download}
          className="inline-flex h-11.5 items-center border border-line-700 px-5.5 font-mono text-xs font-semibold tracking-[0.13em] text-paper transition-colors hover:border-line-600 hover:text-gold"
        >
          {resume.label} ↓
        </a>
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11.5 items-center border border-line-700 px-5.5 font-mono text-xs font-semibold tracking-[0.13em] text-paper transition-colors hover:border-line-600 hover:text-gold"
        >
          LINKEDIN ↗
        </a>
      </div>
    </aside>
  );
}
