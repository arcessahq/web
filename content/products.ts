export type FeatureBlock = { title: string; body: string };

export type Product = {
  slug: string;
  title: string;
  subtitle: string;
  label: string;
  framing: string;
  features: FeatureBlock[];
  badge?: string;
  ctaHeading?: string;
};

const DEFAULT_CTA = "Bring every MCP tool and agent under one governed edge.";

export const products: Product[] = [
  {
    slug: "gateway",
    title: "One secure edge for every AI tool.",
    subtitle:
      "The gateway is the only public surface. CORS, authentication, rate limiting, token revocation, and reverse-proxy routing for every MCP request and agent call.",
    label: "What the gateway does",
    framing:
      "Every tool call and agent invocation enters through one governed front door.",
    features: [
      { title: "Single public surface", body: "Every API, MCP, and .well-known route is mounted and proxied through one edge. Backends stay private." },
      { title: "Rate limiting & revocation", body: "Redis-backed per-user limits and instant token revocation, enforced at the edge." },
      { title: "Auth at the door", body: "Optional auth attaches a rate-limit key and an audit actor to every request." },
      { title: "MCP front door", body: "A single MCP endpoint that resolves, governs, and proxies to the right upstream." },
    ],
  },
  {
    slug: "inventory",
    title: "A catalog for all your MCP tools.",
    subtitle:
      "Register gateways, servers, tools, resources, and prompts in one inventory. Import and export the whole catalog as code.",
    label: "What the catalog tracks",
    framing:
      "Every MCP tool, resource, and prompt in your org, discoverable and versioned in one place.",
    features: [
      { title: "Gateways & federation", body: "Register upstream MCP gateways and pull their catalogs in." },
      { title: "Tools, resources, prompts", body: "A faithful MCP catalog with tags, roots, and servers." },
      { title: "Import / export", body: "Move your whole catalog between environments as code." },
      { title: "Tag everything", body: "Organize and filter the catalog by team, environment, or capability." },
    ],
  },
  {
    slug: "mcp-runtime",
    title: "A complete MCP runtime.",
    subtitle:
      "The full JSON-RPC surface, governed and audited on every call: initialize, tools, resources, prompts, completion, sampling, and elicitation.",
    label: "What the runtime handles",
    framing:
      "Resolve a tool from the catalog, apply policy, proxy upstream, and emit an audit event, every time.",
    features: [
      { title: "Full method surface", body: "tools, resources, prompts, completion, roots, sampling, and elicitation." },
      { title: "Any transport", body: "Dispatch by URL scheme: http(s), ws(s), and local stdio subprocesses." },
      { title: "Governed + audited", body: "Every invocation passes the policy engine and emits an invocation event." },
      { title: "SSE streaming", body: "Server-sent events for long-running tool responses." },
    ],
  },
  {
    slug: "federation",
    title: "Federate every MCP server you run.",
    subtitle:
      "Register upstream gateways, handshake over SSE or stdio, and probe their health on a schedule, with loop protection built in.",
    label: "How federation works",
    framing:
      "Pull every upstream MCP server into one catalog, with health checks and upstream auth.",
    features: [
      { title: "Upstream handshakes", body: "SSE and stdio session handshakes connect upstream MCP servers." },
      { title: "Health probes", body: "Scheduled discovery and health checks keep the catalog accurate." },
      { title: "Upstream auth", body: "Bearer, OAuth 2.0 client-credentials, and tool-level credentials." },
      { title: "Loop guard", body: "Federation cycles are detected and blocked automatically." },
    ],
  },
  {
    slug: "governance",
    title: "Policy for every tool call.",
    subtitle:
      "Allow, block, or require approval on any tool, server, or agent, evaluated at call time, with an approval queue and auto-resume.",
    label: "How governance works",
    framing:
      "Match rules on tool, server, and agent patterns and decide allow, block, or require approval at call time.",
    features: [
      { title: "Three decisions", body: "allow, block, or require_approval, matched on patterns." },
      { title: "Approval queue", body: "Held calls wait for a reviewer; approvals auto-resume the original call." },
      { title: "Decision metadata", body: "Every governed result carries the decision and latency inline." },
      { title: "Defense in depth", body: "Services re-verify the JWT and re-check policy independently." },
    ],
  },
  {
    slug: "observability",
    title: "Audit every AI tool call.",
    subtitle:
      "A durable audit trail and usage rollups for every invocation, powered by a ClickHouse event pipeline over NATS.",
    label: "What you can see",
    framing:
      "Every invocable action publishes one event, so audit, usage, and sessions stay uniform.",
    features: [
      { title: "Audit trail", body: "A complete, queryable record of who called what, when, and the decision." },
      { title: "Usage rollups", body: "Aggregate invocation volume, errors, and latency percentiles." },
      { title: "Event pipeline", body: "Invocation events flow over NATS into ClickHouse." },
      { title: "One subject", body: "Tools, resources, prompts, and agents all report through one event subject." },
    ],
  },
  {
    slug: "session-replay",
    title: "DevTools for AI agents.",
    subtitle:
      "Replay an agent's full session, every tool call, decision, and latency, to debug what your agents actually did.",
    label: "Why session replay",
    framing:
      "Step through an agent's invocations the way you step through a request in your browser's DevTools.",
    badge: "NEW",
    features: [
      { title: "Full session timeline", body: "Every call in a session, in order, with inputs and outputs." },
      { title: "Decisions inline", body: "See where calls were allowed, blocked, or held for approval." },
      { title: "Latency per step", body: "Spot the slow tool in a multi-step agent run." },
      { title: "Built on the audit pipeline", body: "Reconstructed from the same durable event stream." },
    ],
  },
  {
    slug: "secrets",
    title: "Upstream credentials, encrypted at rest.",
    subtitle:
      "Every upstream credential is encrypted with AES-256-GCM. Secrets are never returned in list, get, or export responses.",
    label: "How secrets are handled",
    framing: "Store upstream auth safely: encrypted envelopes in, never plaintext out.",
    features: [
      { title: "AES-256-GCM", body: "Gateway and agent credentials stored as encrypted JSONB envelopes." },
      { title: "Never exposed", body: "Secrets are stripped from every list, get, and export response." },
      { title: "Tool-level auth", body: "Per-tool auth values encrypted with the same master key." },
      { title: "Legacy passthrough", body: "Plaintext legacy values keep working during migration." },
    ],
  },
  {
    slug: "agent-gateway",
    title: "A governed gateway for your AI agents.",
    subtitle:
      "Register agents, publish their cards, and route agent-to-agent invocations through the same governance and audit as every tool.",
    label: "What the agent gateway does",
    framing:
      "Agents are first-class: registered, discoverable, governed, and audited like any other tool.",
    badge: "NEW",
    features: [
      { title: "Agent registry", body: "Register agents and publish provider-shaped agent cards." },
      { title: "Governed invoke", body: "Agent invocations pass the same policy engine as tools." },
      { title: "Tasks", body: "Create, get, and cancel long-running agent tasks." },
      { title: "Audited routing", body: "Every agent call emits an invocation event." },
    ],
  },
  {
    slug: "console",
    title: "A self-serve console for your developers.",
    subtitle:
      "A governed developer surface to browse, try, and debug MCP tools: policy-aware discovery, a tester, an auth debugger, and saved collections.",
    label: "Inside the console",
    framing:
      "Give developers a safe place to discover and try tools, without ever leaving governance behind.",
    badge: "NEW",
    features: [
      { title: "Browse & Try", body: "Policy-aware discovery with a one-click Try it." },
      { title: "Tester", body: "Call tools, resources, and prompts from generated forms." },
      { title: "Auth Debugger", body: "Inspect redacted upstream OAuth handshake steps." },
      { title: "Collections", body: "Save, replay, and assert on requests from the browser." },
    ],
  },
  {
    slug: "identity",
    title: "Auth, RBAC, and SSO out of the box.",
    subtitle:
      "Email/password with argon2id, JWT sessions, role-based access, teams and invites, plus OIDC, SAML SSO, and SCIM provisioning.",
    label: "What identity covers",
    framing:
      "From a seeded bootstrap admin to enterprise SSO and SCIM, identity is built in, not bolted on.",
    features: [
      { title: "Roles & teams", body: "viewer, editor, and admin roles, plus teams and invites." },
      { title: "SSO", body: "OIDC and SAML sign-in that auto-enable from environment config." },
      { title: "SCIM provisioning", body: "Sync users and teams from your identity provider." },
      { title: "Secure by default", body: "argon2id hashing and short-lived JWTs, re-verified per service." },
    ],
  },
  {
    slug: "tokens",
    title: "Scoped, revocable API tokens.",
    subtitle:
      "Issue API tokens scoped to exactly what they can do, catalog read/write, mcp invoke, agents, governance, observability, enforced at the edge.",
    label: "How scopes work",
    framing:
      "Every token carries a scope set, and the gateway enforces it on every mount, not just stores it.",
    features: [
      { title: "Scope catalog", body: "catalog:read/write, mcp:invoke, agents:read/write, govern:read/write, observe:read, admin." },
      { title: "Enforced at the edge", body: "The gateway gates each route by the token's scopes." },
      { title: "Instant revocation", body: "Revoke a token and it stops working immediately, edge-wide." },
      { title: "Unrestricted sessions", body: "An empty scope set means a full session token, for humans." },
    ],
  },
];

export const productMap = Object.fromEntries(
  products.map((p) => [p.slug, p]),
);

export function getProduct(slug: string): Product | undefined {
  return productMap[slug];
}

export function ctaHeadingFor(p: Product): string {
  return p.ctaHeading ?? DEFAULT_CTA;
}
