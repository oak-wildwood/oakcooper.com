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

test("writing index links to an article that renders", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(err.message));

  await page.goto("/writing");
  await page
    .getByRole("link", { name: /Resume PDFs vs\. the parsers/ })
    .click();

  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Resume PDFs vs. the parsers",
  );
  await expect(page.getByRole("heading", { name: "Oak Cooper" })).toBeVisible();
  expect(errors).toEqual([]);
});
