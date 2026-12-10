import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PanelStack } from "./PanelStack";

// jsdom has no layout, so every panel is given a fixed height and the topmost
// element under the focused link is stubbed per test.
const PANEL_HEIGHT = 800;

describe("PanelStack", () => {
  const scrollTo = vi.fn();
  let topmost: Element | null = null;

  beforeEach(() => {
    scrollTo.mockReset();
    vi.stubGlobal("scrollTo", scrollTo);
    vi.stubGlobal("requestAnimationFrame", (run: FrameRequestCallback) => {
      run(0);
      return 0;
    });
    document.elementFromPoint = () => topmost;
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue({
      top: 0,
      left: 0,
      width: 0,
      height: PANEL_HEIGHT,
    } as DOMRect);

    render(
      <PanelStack>
        <section>
          <a href="#one">One</a>
        </section>
        <section data-testid="second" style={{ position: "sticky" }}>
          <a href="#two">Two</a>
        </section>
        <section data-testid="last">
          <a href="#three">Three</a>
        </section>
      </PanelStack>,
    );
    // jsdom can't tell keyboard focus from any other kind.
    const link = screen.getByRole("link", { name: "Two" });
    link.matches = (selector) =>
      selector === ":focus-visible" ||
      Element.prototype.matches.call(link, selector);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("scrolls to a panel when focus lands on a link another panel covers", () => {
    topmost = screen.getByTestId("last");
    act(() => screen.getByRole("link", { name: "Two" }).focus());
    expect(scrollTo).toHaveBeenCalledWith({ top: PANEL_HEIGHT });
  });

  it("does nothing when panels aren't pinned, even if the header covers the link", () => {
    screen.getByTestId("second").style.position = "static";
    topmost = document.body.appendChild(document.createElement("header"));
    act(() => screen.getByRole("link", { name: "Two" }).focus());
    expect(scrollTo).not.toHaveBeenCalled();
    topmost.remove();
  });

  it("leaves the scroll position alone when the link is visible", () => {
    const link = screen.getByRole("link", { name: "Two" });
    topmost = link;
    act(() => link.focus());
    expect(scrollTo).not.toHaveBeenCalled();
  });
});
