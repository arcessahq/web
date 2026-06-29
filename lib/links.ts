// Canonical outbound links. Arcessa is open source, so the "app/demo/careers"
// funnel points at the repo + docs until a hosted product exists. Constant names
// are kept stable so call sites don't churn; only the targets changed.
export const GITHUB_URL = "https://github.com/arcessahq/arcessa";
export const DOCS_URL = "https://arcessahq.github.io/docs";
// "Get started" for an OSS project = the repo / quickstart.
export const APP_URL = GITHUB_URL;
export const DEMO_URL = DOCS_URL;
export const CAREERS_URL = GITHUB_URL;
export const LINKEDIN_URL = GITHUB_URL;

export const productGroups = [
  {
    title: "Gateway & Catalog",
    items: [
      { label: "Edge Gateway", href: "/product-pages/gateway" },
      { label: "Tool Catalog", href: "/product-pages/inventory" },
      { label: "MCP Runtime", href: "/product-pages/mcp-runtime" },
      { label: "Federation", href: "/product-pages/federation" },
    ],
  },
  {
    title: "Governance & Audit",
    items: [
      { label: "Policy Engine", href: "/product-pages/governance" },
      { label: "Observability", href: "/product-pages/observability" },
      { label: "Session Replay", href: "/product-pages/session-replay" },
      { label: "Secrets", href: "/product-pages/secrets" },
    ],
  },
  {
    title: "Agents",
    items: [
      {
        label: "A2A Agent Gateway",
        href: "/product-pages/agent-gateway",
        badge: "NEW",
        description: "Govern and audit agent-to-agent invocations.",
      },
      { label: "Console", href: "/product-pages/console" },
    ],
  },
  {
    title: "Identity",
    items: [
      { label: "Identity & SSO", href: "/product-pages/identity" },
      { label: "Scoped Tokens", href: "/product-pages/tokens" },
    ],
  },
] as const;

export const navLinks = [
  { label: "Enterprise", href: "/enterprise" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "Company", href: "/company" },
] as const;
