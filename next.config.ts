import type { NextConfig } from "next";
import createMDX from "@next/mdx";

/** A request that asks for Markdown, as coding agents do; browsers never send it. */
const wantsMarkdown = [
  { type: "header" as const, key: "accept", value: "(.*)text/markdown(.*)" },
];

const nextConfig: NextConfig = {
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
    const vary = { key: "Vary", value: "Accept" };
    return [
      { source: "/", headers: [vary] },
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
      { source: "/writing", headers: [vary] },
      { source: "/writing/:slug([a-z0-9-]+)", headers: [vary] },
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
