export type PostMeta = {
  slug: string;
  date: string;
  title: string;
};

export const posts: PostMeta[] = [
  { slug: `what-is-an-mcp-control-plane`, date: `Jun 16, 2026`, title: `What is an MCP control plane?` },
  { slug: `governing-ai-tool-access-with-policy`, date: `Jun 12, 2026`, title: `Governing AI Tool Access with Policy` },
  { slug: `session-replay-for-ai-agents`, date: `Jun 9, 2026`, title: `Session Replay: DevTools for AI Agents` },
  { slug: `federating-mcp-servers`, date: `Jun 4, 2026`, title: `Federating MCP Servers Across Your Org` },
  { slug: `scoped-tokens-for-mcp`, date: `May 28, 2026`, title: `Scoped, Revocable Tokens for MCP` },
  { slug: `mcp-runtime-transports-explained`, date: `May 20, 2026`, title: `MCP Runtime Transports Explained` },
  { slug: `observability-for-ai-tool-calls`, date: `May 12, 2026`, title: `Observability for Every AI Tool Call` },
  { slug: `securing-upstream-mcp-credentials`, date: `May 6, 2026`, title: `Securing Upstream MCP Credentials` },
  { slug: `approvals-and-auto-resume-for-tool-calls`, date: `Apr 28, 2026`, title: `Approvals and Auto-Resume for Tool Calls` },
  { slug: `a2a-agent-gateway-overview`, date: `Apr 20, 2026`, title: `The A2A Agent Gateway, Explained` },
  { slug: `self-serve-mcp-with-the-console`, date: `Apr 10, 2026`, title: `Self-Serve MCP with the Console` },
  { slug: `why-the-gateway-is-the-only-public-surface`, date: `Mar 30, 2026`, title: `Why the Gateway Is the Only Public Surface` },
  { slug: `sso-scim-and-rbac-for-mcp`, date: `Mar 20, 2026`, title: `SSO, SCIM, and RBAC for MCP` },
  { slug: `importing-and-exporting-your-tool-catalog`, date: `Mar 10, 2026`, title: `Importing and Exporting Your Tool Catalog` },
  { slug: `from-contextforge-to-a-product`, date: `Feb 24, 2026`, title: `From ContextForge to a Product` },
  { slug: `announcing-arcessa`, date: `Feb 10, 2026`, title: `Announcing Arcessa` },
];

export const featuredPosts = posts.slice(0, 4);

export function getPost(slug: string): PostMeta | undefined {
  return posts.find((p) => p.slug === slug);
}
