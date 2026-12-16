import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {};

// Articles are MDX files in src/content/writing/, imported by the /writing
// routes rather than routed by filename. Plugins are named as strings so
// Turbopack can load them (functions can't cross into Rust).
const withMDX = createMDX({
  options: {
    remarkPlugins: [
      "remark-gfm",
      "remark-frontmatter",
      ["remark-mdx-frontmatter", { name: "frontmatter" }],
    ],
  },
});

export default withMDX(nextConfig);
