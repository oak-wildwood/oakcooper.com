"use client";
import { useRef } from "react";

/**
 * An article image, shown as a cropped thumbnail that opens full size in a
 * lightbox. The lightbox is a native <dialog> opened with showModal(), so it
 * sits in the browser's top layer (above the sticky menu, no z-index fights),
 * traps focus, closes on Escape, and returns focus to the thumbnail.
 *
 * Plain <img> rather than next/image: Markdown gives a src and alt but no
 * dimensions, and the full-size view needs the original file anyway.
 */
export function ArticleImage({ src, alt }: { src: string; alt?: string }) {
  // The caption doubles as the button's accessible name, so the thumbnail
  // itself is decorative (alt="") and the name isn't read twice.
  const label = alt?.trim() || "Image";
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  return (
    <figure className="article-image">
      <button
        type="button"
        onClick={() => {
          dialogRef.current?.showModal();
          // Not autoFocus: React renders that attribute on the server but not
          // on the client, which breaks hydration.
          closeRef.current?.focus();
        }}
        className="group block w-full cursor-zoom-in border border-line-700 bg-ink-900 p-0 text-left transition-colors hover:border-gold"
        aria-haspopup="dialog"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt=""
          loading="lazy"
          className="block aspect-[16/10] w-full object-cover object-top"
        />
        <span className="flex items-center justify-between border-t border-line-700 px-4 py-3 font-mono text-label tracking-[0.12em] text-paper-faint group-hover:text-gold">
          <span>{label.toUpperCase()}</span>
          <span aria-hidden="true">VIEW FULL SIZE ↗</span>
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label={label}
        onClick={(e) => {
          // A click on the backdrop (the dialog itself, outside its content) closes it.
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="m-auto max-h-[92dvh] w-[min(1100px,94vw)] max-w-none overflow-hidden border border-line-700 bg-ink-900 p-0 text-paper backdrop:bg-ink-900/85 backdrop:backdrop-blur-sm"
      >
        <div className="flex items-center justify-between border-b border-line-700 px-4 py-2">
          <span className="font-mono text-label tracking-[0.12em] text-paper-faint">
            {label.toUpperCase()}
          </span>
          <form method="dialog">
            <button
              ref={closeRef}
              type="submit"
              className="action-label h-11 px-3 text-paper hover:text-gold"
            >
              CLOSE
            </button>
          </form>
        </div>
        <div className="max-h-[calc(92dvh-3.75rem)] overflow-y-auto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" className="block h-auto w-full" />
        </div>
      </dialog>
    </figure>
  );
}
