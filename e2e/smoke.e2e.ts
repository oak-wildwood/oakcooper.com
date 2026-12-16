import { expect, test } from "@playwright/test";

test("home page renders without errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("console", (msg) => {
    // Vercel Analytics' script only exists on Vercel, so it 404s here.
    if (msg.location().url.includes("/_vercel/")) return;
    if (msg.type() === "error") errors.push(msg.text());
  });

  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toContainText("Oak");
  await expect(page.locator("main")).toBeVisible();
  // Scroll to the bottom so the client islands further down mount too.
  await page.locator("#contact").scrollIntoViewIfNeeded();
  // Give those islands time to hydrate and throw before checking for errors.
  await page.waitForLoadState("networkidle");

  expect(errors).toEqual([]);
});

test("draft articles stay off the production site", async ({ page }) => {
  // The only article so far is a draft, so production shows no Writing
  // section, no menu link, and 404s for its URL.
  await page.goto("/");
  await expect(page.locator("#writing")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "WRITING" })).toHaveCount(0);

  const article = await page.goto("/writing/resume-pdfs-vs-the-parsers");
  expect(article?.status()).toBe(404);
  const index = await page.goto("/writing");
  expect(index?.status()).toBe(404);
});
