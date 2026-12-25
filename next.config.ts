import type { NextConfig } from "next";
import createMDX from "@next/mdx";

/** A request that asks for Markdown, as coding agents do; browsers never send it. */
const wantsMarkdown = [
  { type: "header" as const, key: "accept", value: "(.*)text/markdown(.*)" },
];

/** Matches only the acorn short-link host, so the main site is unaffected. */
const onAcornHost = [{ type: "host" as const, value: "acorn.oakcooper.com" }];

const nextConfig: NextConfig = {
  // acorn.oakcooper.com/<name> goes to that acorn in the Acorn Gallery, where
  // every acorn is a subdomain, so a new one works here without a deploy. The
  // pattern allows only what the gallery allows in a name. Anything else on the
  // host goes to the gallery's home page. Temporary (307), because the bare
  // address may become a gallery page on this site.
  async redirects() {
    return [
      {
        source: "/:acorn([a-z0-9]+(?:-[a-z0-9]+)*)",
        has: onAcornHost,
        destination: "https://:acorn.acorngallery.workers.dev",
        permanent: false,
      },
      {
        source: "/(.*)",
        has: onAcornHost,
        destination: "https://home.acorngallery.workers.dev",
        permanent: false,
      },
    ];
  },
  // Every page has a Markdown twin, at its own .md address and at the page's
  // address for clients that ask for Markdown.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", has: wantsMarkdown, destination: "/index.md" },
        { source: "/writing", has: wantsMarkdown, destination: "/writing.md" },
        {
          source: "/writing/:slug([a-z0-9-]+)",
          has: wantsMarkdown,
          destination: "/writing/:slug/markdown",
        },
        {
          source: "/writing/:slug([a-z0-9-]+).md",
          destination: "/writing/:slug/markdown",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return [
      {
        // HTML only: the Markdown response has its own Link, to the canonical.
        source: "/",
        missing: wantsMarkdown,
        headers: [
          {
            key: "Link",
            value:
              '</index.md>; rel="alternate"; type="text/markdown", </llms.txt>; rel="describedby"; type="text/plain"',
          },
        ],
      },
    ];
  },
};

// Articles are MDX files in src/content/writing/, imported by the /writing
// routes rather than routed by filename. Plugins are named as strings so
// Turbopack can load them (functions can't cross into Rust).
const withMDX = createMDX({
  options: {
    remarkPlugins: [
      "remark-gfm",
      "remark-frontmatter",
      ["remark-mdx-frontmatter", { name: "frontmatter" }],
      // Obsidian-style callouts, so `> [!aside] Title` written in the vault
      // becomes an aside here without rewriting.
      "@r4ai/remark-callout",
      // A lone image becomes a figure with a button and a dialog, none of
      // which may sit inside the <p> Markdown wraps it in.
      "remark-unwrap-images",
    ],
  },
});

export default withMDX(nextConfig);
