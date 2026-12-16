import { describe, expect, it } from "vitest";
import { isExternalLink } from "./site";

describe("isExternalLink", () => {
  it("is true for other sites", () => {
    expect(isExternalLink("https://github.com/oak-wildwood")).toBe(true);
    expect(isExternalLink("http://example.com")).toBe(true);
  });

  it("is false for this site, relative links, anchors and mail", () => {
    expect(isExternalLink("https://oakcooper.com/writing")).toBe(false);
    expect(isExternalLink("https://www.oakcooper.com/")).toBe(false);
    expect(isExternalLink("/writing")).toBe(false);
    expect(isExternalLink("#section")).toBe(false);
    expect(isExternalLink("mailto:someone@example.com")).toBe(false);
    expect(isExternalLink(undefined)).toBe(false);
  });
});
