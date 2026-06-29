export type PostBody = {
  author: string;
  markdown: string;
};

export const postBodies: Record<string, PostBody> = {
  "what-is-an-mcp-control-plane": {
    author: "Arcessa Team",
    markdown: `The Model Context Protocol (MCP) made it easy to give AI tools and agents real capabilities — read a database, hit an internal API, open a pull request. What it did not do is make those capabilities easy to govern. An MCP **control plane** is the layer that fixes that.

## The problem

Once more than one team starts wiring up MCP tools, you get the same questions every platform team eventually faces:

- Which tools and servers even exist, and who owns them?
- Who is allowed to call what, and under what conditions?
- What actually happened — which agent called which tool, when, and with what result?
- How do we rotate the credentials those tools use upstream?

Answering these per-tool, per-team does not scale. A control plane answers them once, centrally.

## What a control plane provides

A control plane sits between your AI clients and your MCP tools and gives you four things:

### Discovery
A single catalog of every gateway, server, tool, resource, and prompt — federated from the MCP servers you already run.

### Governance
A policy layer evaluated at call time: allow, block, or require approval, matched on tool, server, or agent patterns.

### Observability
A durable audit trail and usage rollups, because "what did our agents do?" should be a query, not an investigation.

### Identity
Auth, roles, SSO, and scoped tokens, so access maps to your org instead of to a pile of shared API keys.

## One public surface

The most important architectural decision is that the **gateway is the only public surface**. Every API route, every MCP request, and every agent invocation enters through one edge that handles auth, rate limiting, and routing. Backends stay private; new capabilities are unreachable until they are explicitly mounted and proxied at the edge.

That single front door is what makes governance and audit *complete* rather than best-effort. If a call reached a tool, it passed through the control plane — no exceptions.

## Where Arcessa fits

Arcessa is exactly this control plane, built as Go microservices plus a Next.js admin UI. The catalog, runtime, governance, observability, identity, and agent gateway each own their slice, and the edge ties them together. The next posts in this series go deep on each layer.`,
  },

  "governing-ai-tool-access-with-policy": {
    author: "Arcessa Team",
    markdown: `Giving an agent access to a tool is a one-line change. Deciding *whether a given call should be allowed* is the hard part — and it is exactly what a policy engine is for.

## Three decisions

Arcessa's policy engine evaluates every tool call and returns one of three decisions:

- **allow** — the call proceeds.
- **block** — the call is rejected before it reaches the upstream tool.
- **require_approval** — the call is held until a human reviewer approves or denies it.

Rules match on patterns over the tool, server, and agent involved, so you can write broad defaults ("block everything in the \`prod-write\` server for non-admins") and narrow exceptions.

## Evaluated at call time

Policy is evaluated in the MCP runtime at \`tools/call\` time — not at registration, not in a nightly job. That means a policy change takes effect on the very next invocation, and there is no window where a tool is registered but ungoverned.

Every governed result carries its decision and the evaluation latency inline (in \`_meta.governance\`), so clients and the audit trail can show *why* a call was allowed or blocked.

## Approvals that resume

\`require_approval\` is only useful if the held call can actually continue. When a reviewer approves a request from the queue, the original call **auto-resumes** and returns its result — the caller does not have to retry or re-issue anything. Denials return a clean error.

## Defense in depth

Because the gateway is the only public surface, every call is governed once at the edge. But services also re-verify the caller's token and re-check policy independently — so a misconfigured internal route can't quietly bypass the rules.

## Start permissive, tighten over time

A practical rollout: start in allow-all (the default), watch the audit trail to learn what your tools and agents actually do, then introduce \`block\` and \`require_approval\` rules where they matter. Governance should follow evidence, not guesswork.`,
  },

  "session-replay-for-ai-agents": {
    author: "Arcessa Team",
    markdown: `When an agent does something surprising, the first question is always the same: *what exactly did it do?* Session replay answers it the way browser DevTools answers "what did this page request?"

## The agent debugging gap

A single agent run can fan out into dozens of tool calls across multiple servers. Logs scattered across those tools tell you fragments. What you want is the **whole session, in order**: every call the agent made, the inputs, the outputs, the governance decision, and how long each step took.

## How it works

Every invocable action in Arcessa — \`tools/call\`, \`resources/read\`, \`prompts/get\`, agent invokes — publishes a single \`InvocationEvent\` on one NATS subject. Observability consumes that stream into ClickHouse.

Because everything reports through one subject, a session is just a slice of that durable stream, reconstructed end to end. Nothing special has to be instrumented per tool.

## What you see

- **A full timeline** of the session's calls, in order, with inputs and outputs.
- **Governance decisions inline** — where calls were allowed, blocked, or held for approval.
- **Latency per step** — so the one slow upstream tool in a ten-step run is obvious.

## Why it matters

Session replay turns "the agent misbehaved" into a concrete, inspectable trace. You can see the exact call that failed, confirm whether policy did what you expected, and hand a reproducible record to whoever owns the upstream tool.

It is the same durable pipeline that powers the audit trail and usage rollups — session replay is just a different lens on it.`,
  },

  "federating-mcp-servers": {
    author: "Arcessa Team",
    markdown: `Most orgs do not have one MCP server — they have many, spun up by different teams. Federation pulls them all into one catalog you can govern and observe centrally.

## Register an upstream

You register an upstream MCP gateway by URL. Arcessa performs a session **handshake** — over SSE or stdio — discovers the tools, resources, and prompts it exposes, and imports them into the catalog. From that point they are first-class entries, governed and audited like anything else.

## Health probes

Upstreams go down, move, or change their toolset. Scheduled **health probes** re-check each federated server and keep the catalog accurate, so discovery reflects reality rather than the state of the world at registration time.

## Upstream auth

Federated calls usually need credentials. Arcessa supports:

- **Bearer** tokens,
- **OAuth 2.0** client-credentials (with a cached token minter), and
- **tool-level** credentials for servers that authenticate per tool.

All upstream credentials are encrypted at rest and never returned in list, get, or export responses.

## Loop protection

Federation graphs can accidentally become cyclic — gateway A federates B, which federates A. A **loop guard** detects these cycles and refuses to follow them, so a misconfiguration can't turn into an infinite proxy chain.

## The payoff

Once your servers are federated, every downstream tool flows through one edge, one policy engine, and one audit trail. Teams keep running their own MCP servers; the control plane gives the org a single, governed view across all of them.`,
  },

  "scoped-tokens-for-mcp": {
    author: "Arcessa Team",
    markdown: `Shared, all-powerful API keys are the default failure mode of internal tooling. Scoped tokens are the fix — and in Arcessa they are *enforced*, not just stored.

## A scope catalog

Every API token carries a set of scopes drawn from a fixed catalog:

- \`catalog:read\` / \`catalog:write\`
- \`mcp:invoke\`
- \`agents:read\` / \`agents:write\`
- \`govern:read\` / \`govern:write\`
- \`observe:read\`
- \`admin\`

A CI job that only needs to call tools gets \`mcp:invoke\`. A dashboard gets \`observe:read\`. Nothing gets \`admin\` unless it truly needs it.

## Enforced at the edge

This is the important part: the gateway **gates each route by scope**. A token without \`catalog:write\` cannot create a tool, no matter which endpoint it hits, because the edge rejects it before the request reaches a backend. Scopes are checked on every mount, not merely recorded at issue time.

An empty scope set means an unrestricted token — that is how human session JWTs and legacy tokens keep working.

## Instant revocation

Tokens are revocable at the edge. Revoke one and it stops working on the very next request, org-wide — backed by a Redis revocation check in the gateway. No waiting for expiry.

## Practical guidance

- Mint a **separate token per integration**, scoped to exactly what it does.
- Prefer short-lived tokens for humans (the session JWT) and scoped tokens for machines.
- Audit usage in observability; if a token's calls don't match its scopes, tighten it.

Scoped tokens turn "who can do what" from a tribal-knowledge problem into something the gateway enforces on every call.`,
  },
};

export function getPostBody(slug: string): PostBody | undefined {
  return postBodies[slug];
}
