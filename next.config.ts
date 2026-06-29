import type { NextConfig } from "next";
import path from "node:path";

// Served under a GitHub Pages project subpath (e.g. /web), so the deploy workflow
// sets PAGES_BASE_PATH=/web. basePath prefixes _next assets + next/link hrefs, and
// fonts load via next/font/local (which respects the prefix). A custom apex domain
// later: set PAGES_BASE_PATH="" and add public/CNAME — no other changes.
const basePath = process.env.PAGES_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export", // static HTML export for GitHub Pages
  images: { unoptimized: true }, // no Next image optimizer on Pages
  trailingSlash: true, // emit route/index.html → clean directory URLs
  basePath,
  assetPrefix: basePath || undefined,

  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
