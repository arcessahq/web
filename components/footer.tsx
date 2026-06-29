import Link from "next/link";
import { Logo } from "./logo";
import { DOCS_URL, GITHUB_URL } from "@/lib/links";

type FooterLink = { label: string; href: string; external?: boolean };
type Col = { title: string; links: FooterLink[] };

const primaryCols: Col[] = [
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/company" },
      { label: "Pricing", href: "/pricing" },
      { label: "GitHub", href: GITHUB_URL, external: true },
    ],
  },
  {
    title: "Gateway & Catalog",
    links: [
      { label: "Edge Gateway", href: "/product-pages/gateway" },
      { label: "Tool Catalog", href: "/product-pages/inventory" },
      { label: "MCP Runtime", href: "/product-pages/mcp-runtime" },
      { label: "Federation", href: "/product-pages/federation" },
    ],
  },
  {
    title: "Governance & Audit",
    links: [
      { label: "Policy Engine", href: "/product-pages/governance" },
      { label: "Observability", href: "/product-pages/observability" },
      { label: "Session Replay", href: "/product-pages/session-replay" },
      { label: "Secrets", href: "/product-pages/secrets" },
    ],
  },
  {
    title: "Identity",
    links: [
      { label: "Identity & SSO", href: "/product-pages/identity" },
      { label: "Scoped Tokens", href: "/product-pages/tokens" },
    ],
  },
];

const secondaryCols: Col[] = [
  {
    title: "Resources",
    links: [
      { label: "What is an MCP control plane", href: "/blog/what-is-an-mcp-control-plane" },
      { label: "Governing AI tool access", href: "/blog/governing-ai-tool-access-with-policy" },
      { label: "Session replay for AI agents", href: "/blog/session-replay-for-ai-agents" },
      { label: "Federating MCP servers", href: "/blog/federating-mcp-servers" },
    ],
  },
  {
    title: "Guides",
    links: [
      { label: "Scoped tokens for MCP", href: "/blog/scoped-tokens-for-mcp" },
      { label: "MCP runtime transports", href: "/blog/mcp-runtime-transports-explained" },
      { label: "Observability for tool calls", href: "/blog/observability-for-ai-tool-calls" },
      { label: "Securing upstream credentials", href: "/blog/securing-upstream-mcp-credentials" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Documentation", href: DOCS_URL, external: true },
      { label: "Quickstart", href: DOCS_URL, external: true },
      { label: "License (Apache 2.0)", href: "https://github.com/arcessahq/arcessa/blob/main/LICENSE", external: true },
    ],
  },
  {
    title: "Project",
    links: [
      { label: "GitHub", href: GITHUB_URL, external: true },
      { label: "Docs", href: DOCS_URL, external: true },
    ],
  },
];

function FooterLinkItem({ link }: { link: FooterLink }) {
  const cls = "text-[15px] text-cream/90 transition-opacity hover:opacity-70";
  return link.external ? (
    <a href={link.href} target="_blank" rel="noopener" className={cls}>
      {link.label}
    </a>
  ) : (
    <Link href={link.href} className={cls}>
      {link.label}
    </Link>
  );
}

function Column({ col }: { col: Col }) {
  return (
    <div>
      <p className="mb-4 text-[15px] text-cream/70">{col.title}</p>
      <ul className="space-y-3">
        {col.links.map((link) => (
          <li key={link.label}>
            <FooterLinkItem link={link} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-footer-line bg-footer">
      <div className="mx-auto w-full max-w-[1300px] px-5 py-12 sm:px-10">
        <div className="flex flex-col gap-10 lg:flex-row">
          <div className="lg:w-1/4">
            <Logo className="text-lg text-cream" />
          </div>

          <div className="flex-1">
            <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-5">
              {primaryCols.slice(0, 2).map((col) => (
                <Column key={col.title} col={col} />
              ))}

              <div>
                <p className="mb-4 text-[15px] text-cream/70">Agents</p>
                <Link href="/product-pages/agent-gateway" className="block group">
                  <span className="flex items-center gap-1.5">
                    <span className="text-[15px] text-cream/90 group-hover:opacity-70">
                      A2A Agent Gateway
                    </span>
                    <span className="rounded px-1.5 py-0.5 text-[11px] font-semibold tracking-wide text-pink bg-pink/15">
                      NEW
                    </span>
                  </span>
                  <span className="mt-1 block text-[13px] leading-snug text-cream/60">
                    Govern and audit agent-to-agent invocations.
                  </span>
                </Link>
                <Link
                  href="/product-pages/console"
                  className="mt-3 block text-[15px] text-cream/90 transition-opacity hover:opacity-70"
                >
                  Console
                </Link>
              </div>

              {primaryCols.slice(2).map((col) => (
                <Column key={col.title} col={col} />
              ))}
            </div>

            <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-footer-line pt-10 md:grid-cols-4">
              {secondaryCols.map((col) => (
                <Column key={col.title} col={col} />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-footer-line pt-6 sm:flex-row sm:items-center">
          <p className="text-[15px] text-cream/90">Arcessa © 2026 — Apache 2.0</p>
          <p className="text-[15px] text-cream/70">The open-source control plane for MCP</p>
        </div>
      </div>
    </footer>
  );
}
