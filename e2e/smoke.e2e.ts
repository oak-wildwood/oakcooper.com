import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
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

// Read from the content folder, so this keeps passing as articles move from
// draft to published: drafts must 404, and the WRITING link and /writing index
// exist exactly when something is published.
const WRITING_DIR = path.join(process.cwd(), "src/content/writing");
const articles = readdirSync(WRITING_DIR)
  .filter((f) => f.endsWith(".mdx"))
  .map((f) => ({
    slug: f.replace(/\.mdx$/, ""),
    draft: /^draft:\s*true\s*$/m.test(
      readFileSync(path.join(WRITING_DIR, f), "utf8").split(/^---$/m)[1] ?? "",
    ),
  }));
const drafts = articles.filter((a) => a.draft);
const published = articles.filter((a) => !a.draft);

test("draft articles stay off the production site", async ({ page }) => {
  for (const { slug } of drafts) {
    const res = await page.goto(`/writing/${slug}`);
    expect(res?.status(), `/writing/${slug} is a draft`).toBe(404);
  }

  await page.goto("/");
  const link = page.getByRole("link", { name: "WRITING" });
  if (published.length === 0) {
    await expect(link).toHaveCount(0);
    expect((await page.goto("/writing"))?.status()).toBe(404);
  } else {
    await expect(link.first()).toBeAttached();
    expect((await page.goto("/writing"))?.status()).toBe(200);
  }
});
