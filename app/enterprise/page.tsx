import type { Metadata } from "next";
import { Button } from "@/components/button";
import { CTASection } from "@/components/cta-section";
import { Container, Heading, SectionLabel, Stat } from "@/components/ui";
import { FadeIn } from "@/components/fade-in";
import { DOCS_URL, DEMO_URL } from "@/lib/links";

export const metadata: Metadata = {
  title: "Enterprise",
  description:
    "OIDC + SAML SSO, SCIM, fine-grained RBAC, scoped revocable tokens, encrypted secrets, a durable audit trail, and self-hosted / air-gapped deployment for the MCP control plane.",
};

const compliance = [
  { name: "SSO", status: "OIDC + SAML" },
  { name: "SCIM", status: "Provisioning" },
  { name: "RBAC", status: "Fine-grained + scoped tokens" },
  { name: "Secrets", status: "AES-256-GCM at rest" },
  { name: "Audit", status: "ClickHouse trail + replay" },
  { name: "Compliance", status: "SOC 2 / HIPAA / FedRAMP catalogs" },
];

const securityFeatures = [
  {
    title: "On-premise deployment",
    body: "Run the entire control plane inside your own infrastructure. Tool calls and secrets never leave your network.",
    bullets: [
      "Runs in your environment",
      "Full data sovereignty",
      "Air-gapped deployment available",
      "Bring your own Postgres, Redis, ClickHouse",
    ],
  },
  {
    title: "Granular access control",
    body: "Role-based access plus scoped, revocable API tokens enforced at the edge.",
    bullets: [
      "viewer / editor / admin roles",
      "Scoped tokens enforced per route",
      "SSO and SCIM provisioning",
      "Full audit trail for every call",
    ],
  },
];

export default function EnterprisePage() {
  return (
    <>
      <section className="border-b border-grey/10 py-24">
        <Container className="text-center">
          <FadeIn>
            <Heading as="h1" className="mx-auto max-w-3xl text-5xl sm:text-6xl">
              Built for teams that take MCP security seriously
            </Heading>
          </FadeIn>
          <p className="mx-auto mt-6 max-w-xl text-grey">
            Arcessa ships the security and governance controls your organization
            needs before AI tools reach production — and you self-host all of it.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button variant="secondary" href={DOCS_URL}>
              Read the docs
            </Button>
            <Button href={DEMO_URL}>Quickstart</Button>
          </div>
        </Container>
      </section>

      <section className="border-b border-grey/10 py-24">
        <Container>
          <div className="mb-12 max-w-2xl">
            <SectionLabel>Enterprise Ready</SectionLabel>
            <Heading className="mt-4 text-4xl sm:text-5xl">
              Everything your security team is going to ask about
            </Heading>
            <p className="mt-5 text-grey">
              Industry-standard security practices, from auth and RBAC to
              encrypted secrets at rest and a durable audit trail.
            </p>
          </div>
          <FadeIn className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {compliance.map((c) => (
              <div
                key={c.name}
                className="rounded-xl border border-grey/15 bg-bg-soft p-6"
              >
                <p className="font-display text-2xl text-heading">{c.name}</p>
                <p className="mt-1 text-sm text-grey">{c.status}</p>
              </div>
            ))}
          </FadeIn>
        </Container>
      </section>

      <section className="border-b border-grey/10 py-24">
        <Container className="max-w-3xl">
          <SectionLabel>One edge, every signal.</SectionLabel>
          <Heading className="mt-4 text-4xl sm:text-5xl">
            Built for complex AI organizations
          </Heading>
          <p className="mt-5 text-grey">
            Tools, agents, MCP servers, prompts, and resources — every contributor
            federated, governed, and attributed at one edge.
          </p>
        </Container>
      </section>

      <section className="border-b border-grey/10 py-24">
        <Container>
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <Heading className="text-4xl sm:text-5xl">
              Self-host in minutes, not quarters.
            </Heading>
            <p className="mt-5 text-grey">
              One edge to deploy and one catalog to fill. `make infra-up &amp;&amp;
              make dev` brings the whole control plane up locally.
            </p>
          </div>
          <FadeIn className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-brand/40 bg-tertiary-3 p-8 text-center">
              <p className="text-sm text-grey">Arcessa</p>
              <p className="font-display mt-2 text-4xl font-light text-heading">
                Minutes
              </p>
            </div>
            <div className="rounded-2xl border border-grey/15 bg-bg-soft p-8 text-center">
              <p className="text-sm text-grey">Building it yourself</p>
              <p className="font-display mt-2 text-4xl font-light text-grey">
                Quarters
              </p>
            </div>
          </FadeIn>
        </Container>
      </section>

      <section className="border-b border-grey/10 py-24">
        <Container>
          <FadeIn className="grid gap-6 lg:grid-cols-2">
            {securityFeatures.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-grey/15 bg-bg-soft p-8"
              >
                <h3 className="font-display text-2xl text-heading">{f.title}</h3>
                <p className="mt-3 text-grey">{f.body}</p>
                <ul className="mt-6 space-y-2.5">
                  {f.bullets.map((b) => (
                    <li key={b} className="flex gap-2.5 text-[15px] text-heading">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </FadeIn>
        </Container>
      </section>

      <section className="border-b border-grey/10 py-24">
        <Container className="text-center">
          <p className="text-grey">
            Every tool call and agent invocation, recorded and queryable
          </p>
          <div className="mt-4">
            <Stat value="Every call" label="Governed, guarded, and audited" />
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
