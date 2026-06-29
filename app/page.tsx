import { Button } from "@/components/button";
import { CTASection } from "@/components/cta-section";
import { Container, Heading, SectionLabel, Stat } from "@/components/ui";
import { FadeIn } from "@/components/fade-in";
import { OutputWidget } from "@/components/home/output-widget";
import { FeatureTabs } from "@/components/home/feature-tabs";
import { APP_URL, DEMO_URL } from "@/lib/links";

// Real, verifiable capabilities — not certifications. Arcessa ships compliance
// *reporting* control catalogs (SOC 2 / HIPAA / FedRAMP), not an audited cert.
const capabilities = [
  { name: "SSO", status: "OIDC + SAML" },
  { name: "SCIM", status: "Provisioning" },
  { name: "RBAC", status: "Fine-grained + scoped tokens" },
  { name: "Secrets", status: "AES-256-GCM at rest" },
  { name: "Audit", status: "ClickHouse trail + replay" },
  { name: "Compliance", status: "SOC 2 / HIPAA / FedRAMP catalogs" },
];

const badges = ["Open source", "Apache 2.0", "Self-hostable", "MCP 2025-11-25"];

const graphInputs = ["Tools", "Agents", "MCP Servers", "Prompts", "Resources"];
const graphOutputs = ["Policy", "Audit", "Usage"];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-grey/10">
        <div className="bg-grid-tile pointer-events-none absolute inset-0 opacity-[0.5]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_30%,transparent,var(--color-bg))]" />
        <Container className="relative flex flex-col items-center pt-28 pb-16 text-center sm:pt-36">
          <FadeIn>
            <Heading as="h1" className="mx-auto max-w-4xl text-5xl sm:text-7xl">
              The open-source control plane for MCP.
            </Heading>
          </FadeIn>
          <FadeIn delay={80}>
            <p className="mx-auto mt-6 max-w-xl text-lg text-grey">
              Govern, discover, and observe every MCP tool and AI agent across
              your org — from one secure edge. Self-host it under Apache 2.0.
            </p>
          </FadeIn>
          <FadeIn delay={160} className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button variant="secondary" href={DEMO_URL}>
              Quickstart
            </Button>
            <Button href={APP_URL}>Star on GitHub</Button>
          </FadeIn>
        </Container>
      </section>

      <section className="border-b border-grey/10 py-20">
        <Container>
          <OutputWidget />
        </Container>
      </section>

      <section className="border-b border-grey/10 py-16">
        <Container className="text-center">
          <SectionLabel>Open source, self-hostable, built on open standards</SectionLabel>
          <FadeIn className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {badges.map((label) => (
              <span
                key={label}
                className="rounded-full border border-grey/15 bg-bg-soft px-4 py-1.5 text-sm font-medium text-heading"
              >
                {label}
              </span>
            ))}
          </FadeIn>
        </Container>
      </section>

      <section className="border-b border-grey/10 py-28">
        <Container className="max-w-4xl text-center">
          <SectionLabel>One edge, every signal.</SectionLabel>
          <FadeIn>
            <Heading className="mt-5 text-4xl sm:text-5xl">
              Govern, discover, and observe every tool, agent, and invocation in
              one place.
            </Heading>
          </FadeIn>
        </Container>
      </section>

      <section className="border-b border-grey/10 py-28">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <Heading className="text-4xl sm:text-5xl">
              Every tool and agent, unified under one gateway
            </Heading>
            <p className="mx-auto mt-5 max-w-xl text-grey">
              Tools, agents, MCP servers, prompts, and resources — federated into
              one catalog and governed at a single edge.
            </p>
          </div>

          <FadeIn className="mt-14 flex flex-col items-center gap-6 lg:flex-row lg:justify-between">
            <div className="flex flex-wrap justify-center gap-2">
              {graphInputs.map((n) => (
                <span
                  key={n}
                  className="rounded-lg border border-grey/15 bg-bg-soft px-4 py-2 text-sm text-heading"
                >
                  {n}
                </span>
              ))}
            </div>

            <div className="rounded-xl bg-brand px-6 py-3 font-display text-lg text-cream">
              Arcessa
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              {graphOutputs.map((n) => (
                <span
                  key={n}
                  className="rounded-lg border border-brand/30 bg-tertiary-3 px-4 py-2 text-sm text-heading"
                >
                  {n}
                </span>
              ))}
            </div>
          </FadeIn>
        </Container>
      </section>

      <section className="border-b border-grey/10 py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <FadeIn>
            <Heading as="h3" className="text-3xl sm:text-4xl">
              One place to see — and govern — every AI tool call and agent in
              your org.
            </Heading>
            <p className="mt-6 text-grey">
              Every invocation passes the policy engine and guardrails, then lands
              in a durable audit trail. No exceptions, no blind spots.
            </p>
          </FadeIn>
          <FadeIn delay={100} className="grid grid-cols-2 gap-6">
            <div className="rounded-2xl border border-grey/15 bg-bg-soft p-8">
              <Stat value="Every call" label="Governed, guarded, and audited" />
            </div>
            <div className="rounded-2xl border border-grey/15 bg-bg-soft p-8">
              <Stat value="Self-host" label="Runs on your infrastructure" />
            </div>
          </FadeIn>
        </Container>
      </section>

      <section className="border-b border-grey/10 py-28">
        <Container>
          <div className="mb-10 max-w-2xl">
            <SectionLabel>Platform</SectionLabel>
            <Heading className="mt-4 text-4xl sm:text-5xl">
              Everything you need to run MCP in production
            </Heading>
          </div>
          <FeatureTabs />
        </Container>
      </section>

      <section className="border-b border-grey/10 py-28">
        <Container className="text-center">
          <SectionLabel>Built for production</SectionLabel>
          <Heading className="mx-auto mt-4 max-w-3xl text-4xl sm:text-5xl">
            Govern AI tool access at scale
          </Heading>
          <p className="mx-auto mt-5 max-w-xl text-grey">
            Eight focused Go services and a Next.js console. Self-host the whole
            control plane, or run a single service — it&apos;s all open source.
          </p>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
            <Button variant="secondary" href={DEMO_URL}>
              Quickstart
            </Button>
            <Button href={APP_URL}>Star on GitHub</Button>
          </div>
        </Container>
      </section>

      <section className="border-b border-grey/10 py-28">
        <Container>
          <div className="mb-12 max-w-2xl">
            <SectionLabel>Enterprise Ready</SectionLabel>
            <Heading className="mt-4 text-4xl sm:text-5xl">
              Built for teams that can&apos;t compromise on security
            </Heading>
            <p className="mt-5 text-grey">
              OIDC + SAML SSO, SCIM provisioning, fine-grained RBAC, scoped
              revocable tokens, encrypted secrets, and a durable audit trail.
            </p>
          </div>
          <FadeIn className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {capabilities.map((c) => (
              <div
                key={c.name}
                className="rounded-xl border border-grey/15 bg-bg-soft p-6"
              >
                <p className="font-display text-2xl text-heading">{c.name}</p>
                <p className="mt-1 text-sm text-grey">{c.status}</p>
              </div>
            ))}
          </FadeIn>
          <div className="mt-10">
            <Button variant="secondary" href="/enterprise">
              View Enterprise Page
            </Button>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
