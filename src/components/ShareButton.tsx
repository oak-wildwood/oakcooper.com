"use client";
import { useState } from "react";

/**
 * One quiet SHARE control. Opens the system share sheet where there is one
 * (phones, Safari, Edge); elsewhere it copies the link. Always shares the
 * canonical URL, so a link copied from a preview still points at the live site.
 */
export function ShareButton({
  url,
  title,
  text,
}: {
  url: string;
  title: string;
  text: string;
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function share() {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ url, title, text });
        return;
      } catch (err) {
        // Closing the sheet is not an error worth reporting.
        if (err instanceof DOMException && err.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 2500);
  }

  return (
    <button
      type="button"
      onClick={share}
      className="hit-area shrink-0 border-b border-gold pb-1 font-mono text-xs font-semibold tracking-[0.16em] text-gold"
    >
      {/* Announced on change, so a screen reader hears that the copy worked. */}
      <span aria-live="polite">
        {status === "copied"
          ? "LINK COPIED"
          : status === "failed"
            ? "COPY FAILED"
            : "SHARE ↗"}
      </span>
    </button>
  );
}
