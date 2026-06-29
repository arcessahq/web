import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { posts } from "@/content/posts";
import { products } from "@/content/products";

export const dynamic = "force-static";

// Enumerates every static + generated route so search engines and agents can
// discover the whole site. URLs are absolute (SITE_URL) so they're valid even
// though the file is served under the /web subpath.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPaths = ["", "/enterprise", "/pricing", "/blog", "/company"];
  const blogPaths = posts.map((p) => `/blog/${p.slug}`);
  const productPaths = products.map((p) => `/product-pages/${p.slug}`);

  return [...staticPaths, ...blogPaths, ...productPaths].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.startsWith("/product-pages") ? 0.8 : 0.6,
  }));
}
