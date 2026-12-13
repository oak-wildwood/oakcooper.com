"use client";

import { useState, type KeyboardEvent } from "react";
import type { Testimonial } from "@/lib/testimonials";

/**
 * Manual-only cycling — prev/next plus dot indicators, no autoplay. The dots
 * reuse the tier meter's lit-gold/dim-dashed language (`TierMeter.tsx`)
 * rather than inventing a new indicator style. Arrow keys work as soon as
 * anything inside (a nav button, a dot) has focus, since the handler sits on
 * the wrapping div and keydown bubbles up to it.
 */
export function TestimonialCarousel({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const [index, setIndex] = useState(0);
  const testimonial = testimonials[index];
  const canCycle = testimonials.length > 1;

  function goPrev() {
    setIndex(
      (current) => (current - 1 + testimonials.length) % testimonials.length,
    );
  }

  function goNext() {
    setIndex((current) => (current + 1) % testimonials.length);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") goPrev();
    if (event.key === "ArrowRight") goNext();
  }

  return (
    <div className="mt-11 lg:mt-14" onKeyDown={onKeyDown}>
      <div className="flex items-start gap-3 sm:gap-6">
        <NavButton
          onClick={goPrev}
          disabled={!canCycle}
          label="Previous recommendation"
          glyph="←"
        />

        <div
          aria-live="polite"
          className="min-h-[220px] max-w-[68ch] flex-1 sm:min-h-[180px]"
        >
          <blockquote className="font-read text-[clamp(1.15rem,2vw,1.5rem)] font-light leading-[1.5] text-paper">
            &ldquo;{testimonial.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-6 font-mono text-[11.5px] tracking-[0.1em] text-paper-faint">
            <span className="font-semibold text-gold">
              {testimonial.name.toUpperCase()}
            </span>
            {" — "}
            {testimonial.title.toUpperCase()}
            {testimonial.company && ` · ${testimonial.company.toUpperCase()}`}
            {testimonial.relationship && (
              <span className="mt-1 block text-paper-mute">
                {testimonial.relationship}
              </span>
            )}
          </figcaption>
        </div>

        <NavButton
          onClick={goNext}
          disabled={!canCycle}
          label="Next recommendation"
          glyph="→"
        />
      </div>

      {canCycle && (
        <div
          role="group"
          aria-label="Choose a recommendation"
          className="mt-2.5 flex items-center gap-2.5 pl-[calc(2.75rem+0.75rem)] sm:pl-[calc(2.75rem+1.5rem)]"
        >
          {/* The button is the tap target; the thin rule inside is the mark. */}
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show recommendation from ${t.name}`}
              aria-current={i === index || undefined}
              className="group flex h-11 w-6 shrink-0 cursor-pointer items-center"
            >
              {i === index ? (
                <span
                  className="h-[3px] w-full"
                  style={{
                    background: "var(--color-gold)",
                    boxShadow: "0 0 7px rgba(232,201,140,.65)",
                  }}
                />
              ) : (
                <span className="w-full border-t-[1.5px] border-dashed border-line-500 transition-colors group-hover:border-paper-faint" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function NavButton({
  onClick,
  disabled,
  label,
  glyph,
}: {
  onClick: () => void;
  disabled: boolean;
  label: string;
  glyph: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line-700 font-mono text-lg text-paper-dim transition-colors hover:border-gold-line hover:text-gold focus-visible:border-gold-line focus-visible:text-gold disabled:pointer-events-none disabled:opacity-30"
    >
      {glyph}
    </button>
  );
}
