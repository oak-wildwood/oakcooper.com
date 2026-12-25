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

test("agents can find the site and read it as Markdown", async ({
  request,
}) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Sitemap: https://oakcooper.com/sitemap.xml");
  // Articles are closed to AI training crawlers, and to nobody else.
  const groups = robots.split(/\n\s*\n/);
  const closed = groups.filter((g) => g.includes("Disallow: /writing"));
  expect(closed.join()).toContain("User-Agent: GPTBot");
  expect(closed.join()).not.toMatch(/User-Agent: (\*|.*Search|.*-User)/);
  expect(robots.match(/Disallow: (?!\/writing$)/m)).toBeNull();

  const sitemap = await (await request.get("/sitemap.xml")).text();
  const llms = await (await request.get("/llms.txt")).text();
  expect(llms).toContain("open to work");

  // The page's own address, and its .md twin, both serve Markdown.
  const pages = ["/", ...published.map((a) => `/writing/${a.slug}`)];
  for (const url of pages) {
    const html = await request.get(url, { headers: { Accept: "text/html" } });
    expect(html.headers()["content-type"]).toContain("text/html");

    for (const res of [
      await request.get(url, { headers: { Accept: "text/markdown" } }),
      await request.get(url === "/" ? "/index.md" : `${url}.md`),
    ]) {
      expect(res.status(), url).toBe(200);
      expect(res.headers()["content-type"]).toContain("text/markdown");
      expect(res.headers()["link"]).toContain('rel="canonical"');
      expect(await res.text()).toMatch(/^# /);
    }
  }

  for (const { slug } of published) expect(sitemap).toContain(slug);
  for (const { slug } of drafts) {
    expect(sitemap).not.toContain(slug);
    expect(llms).not.toContain(slug);
    expect((await request.get(`/writing/${slug}.md`)).status()).toBe(404);
  }
});

test("home page describes Oak in structured data", async ({ page }) => {
  await page.goto("/");
  const json = await page
    .locator('script[type="application/ld+json"]')
    .textContent();
  const data = JSON.parse(json ?? "");
  expect(data["@type"]).toBe("ProfilePage");
  expect(data.mainEntity.seeks.description).toContain("open to work");
});
