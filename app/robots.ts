import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

// Allow every crawler — including LLM/agent crawlers (GPTBot, ClaudeBot,
// PerplexityBot, Google-Extended, etc.) — and advertise the sitemap + llms.txt.
// NOTE: on a GitHub Pages *project* subpath this is served at /web/robots.txt;
// crawlers read robots.txt from the host root, so it's fully effective once the
// site is on its custom apex domain.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
