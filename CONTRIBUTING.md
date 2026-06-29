# Contributing to the Arcessa website

Thanks for helping improve the [Arcessa](https://github.com/arcessahq/arcessa) website! This
repo is **only the marketing site** (a static Next.js app). For the product itself — the
gateway, runtime, governance, etc. — see [arcessahq/arcessa](https://github.com/arcessahq/arcessa).

By contributing you agree your contributions are licensed under this repo's [MIT License](LICENSE).

## Setup

Requirements: **Node 24+** (`nvm use 24`).

```bash
npm install
npm run dev        # http://localhost:3000
```

## Before you open a PR

```bash
npm run lint                       # eslint
PAGES_BASE_PATH=/web npm run build # must succeed and emit ./out
```

- Keep the design system consistent — reuse the components in `components/` and the theme
  tokens / `--color-*` variables in `app/globals.css`.
- Content lives in `content/*.ts` (products, posts, pricing) — prefer editing data there over
  hardcoding copy in pages.
- **Keep claims truthful.** No invented metrics, fake customers/logos, or unearned
  certifications — Arcessa is a pre-release open-source project. Compliance is described as
  control *catalogs* (SOC 2 / HIPAA / FedRAMP), not certifications.
- If you add a route, it's picked up by `app/sitemap.ts` automatically when it derives from
  `content/*`; otherwise add it to the static list there. Update [`public/llms.txt`](public/llms.txt)
  if you add a significant page.
- Don't add server-only features — the site is a **static export** (`output: "export"`), so
  no API routes, server actions, or runtime image optimization.

## Good first contributions

Copy fixes, accessibility improvements, new blog posts (`content/posts.ts` + `content/post-bodies.ts`),
and performance/Lighthouse tweaks are all welcome.

## Reporting

- **Website** bugs/typos → open an issue in this repo.
- **Product / security** issues → use [arcessahq/arcessa](https://github.com/arcessahq/arcessa)
  (see its `SECURITY.md` for vulnerabilities). See [SECURITY.md](SECURITY.md) here too.
