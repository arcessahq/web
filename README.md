<div align="center">

# Arcessa — Website

The marketing site for **[Arcessa](https://github.com/arcessahq/arcessa)**, the open-source
control plane for the Model Context Protocol (MCP) and AI agents.

[![Deploy](https://github.com/arcessahq/web/actions/workflows/deploy.yml/badge.svg)](https://github.com/arcessahq/web/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16-black.svg?logo=next.js)](https://nextjs.org)

**Live:** https://arcessahq.github.io/web · **Product:** [arcessahq/arcessa](https://github.com/arcessahq/arcessa) · **Docs:** https://arcessahq.github.io/docs

</div>

---

A static [Next.js 16](https://nextjs.org) site (App Router, Tailwind v4, TypeScript),
exported to plain HTML and published to GitHub Pages via GitHub Actions.

## Develop

Requirements: **Node 24+** (`nvm use 24`).

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build (static export)

```bash
npm run build      # static HTML export → ./out
npx serve out      # preview the production export locally
```

The build is fully static (`output: "export"` in `next.config.ts`) — no server runtime.

## Deploy

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds and publishes
`out/` to GitHub Pages. Enable it once under **Settings → Pages → Source: GitHub Actions**.

The site is served from a project subpath, so the build sets a base path:

- **Project page** (`arcessahq.github.io/web`): the workflow builds with `PAGES_BASE_PATH=/web`.
- **Custom domain** (later): set `PAGES_BASE_PATH=""`, update `SITE_URL` in `lib/site.ts`,
  and add `public/CNAME`. Nothing else changes.

## Structure

```
app/            # routes: home, enterprise, pricing, blog/[slug], product-pages/[slug], company
components/     # nav, footer, hero/feature sections, UI primitives
content/        # typed content (products, posts, pricing)
lib/site.ts     # canonical site URL + name/description (single source for SEO + JSON-LD)
public/         # fonts, images, llms.txt
app/robots.ts   # robots.txt (static)
app/sitemap.ts  # sitemap.xml (enumerates all routes)
```

SEO + agent discoverability is built in: rich metadata, schema.org **JSON-LD**
(`SoftwareApplication`/`Organization`/`WebSite`), `sitemap.xml`, `robots.txt`, and an
[`llms.txt`](public/llms.txt) ([llmstxt.org](https://llmstxt.org)) so LLM/agent crawlers can
parse the project.

## Contributing & license

See [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).
This **website** is [MIT-licensed](LICENSE); the **Arcessa product**
([arcessahq/arcessa](https://github.com/arcessahq/arcessa)) is Apache-2.0.
