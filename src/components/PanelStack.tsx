"use client";

import { useRef, type FocusEvent, type ReactNode } from "react";

/**
 * Wraps the pinned project panels and keeps keyboard focus visible.
 *
 * A pinned panel counts as on screen even when later panels are painted over
 * it, so the browser sees no reason to scroll when focus lands on one of its
 * links. This does the scroll instead: if the focused control is covered, go to
 * the position where its panel is on top.
 */
export function PanelStack({ children }: { children: ReactNode }) {
  const stackRef = useRef<HTMLDivElement>(null);

  function onFocus({ target }: FocusEvent<HTMLDivElement>) {
    const stack = stackRef.current;
    // Mouse focus is already under the pointer. The viewer's portal bubbles its
    // focus events here too, and it isn't part of the stack.
    if (!stack?.contains(target) || !target.matches(":focus-visible")) return;

    // Unpinned panels are in normal flow, where the browser's own scroll is
    // right. Reading the style keeps the `pinned:` breakpoint in one place.
    const panel = [...stack.children].find((child) => child.contains(target));
    if (!panel || getComputedStyle(panel).position !== "sticky") return;

    // Wait out the browser's own scroll-into-view so this one wins.
    requestAnimationFrame(() => {
      if (document.activeElement !== target || !isCovered(target)) return;

      let top = stack.getBoundingClientRect().top + window.scrollY;
      for (const child of stack.children) {
        if (child === panel) break;
        top += child.getBoundingClientRect().height;
      }
      window.scrollTo({ top });
    });
  }

  return (
    <div ref={stackRef} onFocus={onFocus}>
      {children}
    </div>
  );
}

function isCovered(element: Element): boolean {
  const { left, top, width, height } = element.getBoundingClientRect();
  const hit = document.elementFromPoint(left + width / 2, top + height / 2);
  return !hit || !(element.contains(hit) || hit.contains(element));
}
