import type { Metadata } from "next";
import { Button } from "@/components/button";
import { CTASection } from "@/components/cta-section";
import { Container, Heading, SectionLabel } from "@/components/ui";
import { FadeIn } from "@/components/fade-in";
import { GITHUB_URL } from "@/lib/links";

export const metadata: Metadata = {
  title: "Company",
  description:
    "Arcessa is the open-source control plane for MCP — so every team can adopt AI tools and agents with governance, discovery, and observability built in.",
};

const cards = [
  {
    title: "Govern by default",
    body: "Every tool call and agent invocation passes through policy and audit. Safety isn't a bolt-on.",
  },
  {
    title: "Open at the core",
    body: "The control plane is open source and self-hostable. Your tools and secrets stay in your network.",
  },
  {
    title: "One edge for everything",
    body: "Tools, agents, MCP servers, prompts, and resources — federated and attributed at a single front door.",
  },
  {
    title: "Built on hard-won standards",
    body: "A faithful MCP runtime, scoped tokens, encrypted secrets, and a durable event pipeline — the unglamorous parts done right.",
  },
];

function CardIcon({ i }: { i: number }) {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 text-heading" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {i === 0 && <path d="M12 3.5l7 3v5c0 4-2.8 6.2-7 7.5-4.2-1.3-7-3.5-7-7.5v-5l7-3zM9 12l2 2 4-4" />}
      {i === 1 && <><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.3 2.4 2.3 14.6 0 17M12 3.5c-2.3 2.4-2.3 14.6 0 17" /></>}
      {i === 2 && <><circle cx="6" cy="16" r="2.5" /><circle cx="18" cy="16" r="2.5" /><path d="M12 5v6M8 14l4-3 4 3" /></>}
      {i === 3 && <path d="M4 7l8-3.5L20 7v10l-8 3.5L4 17V7zM4 7l8 3.5M20 7l-8 3.5M12 10.5V20" />}
    </svg>
  );
}

export default function CompanyPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-grey/10">
        <div className="bg-grid-tile pointer-events-none absolute inset-0 opacity-[0.4]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_30%,transparent,var(--color-bg))]" />
        <Container className="relative flex flex-col items-center py-32 text-center sm:py-40">
          <FadeIn>
            <Heading as="h1" className="mx-auto max-w-3xl text-5xl sm:text-6xl">
              We&apos;re building the control plane for MCP
            </Heading>
          </FadeIn>
          <p className="mx-auto mt-6 max-w-lg text-grey">
            Arcessa exists so every team can adopt AI tools and agents with
            governance, discovery, and observability built in — open source.
          </p>
          <div className="mt-8">
            <Button href={GITHUB_URL}>Star on GitHub</Button>
          </div>
        </Container>
      </section>

      <section className="border-b border-grey/10 py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <FadeIn>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-grey/15 bg-gradient-to-br from-tertiary-3 via-bg-soft to-tertiary">
              <div className="absolute inset-0 bg-grid-tile opacity-[0.5]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="h-20 w-20 text-brand" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2.5l8 4.1v6c0 4.6-3.2 7.2-8 8.9-4.8-1.7-8-4.3-8-8.9v-6l8-4.1z" />
                  <path d="M8.4 12h7.2M12 8.4v7.2" />
                </svg>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={100} className="flex flex-col gap-12">
            <div className="space-y-5 text-xl leading-relaxed text-heading">
              <p>
                MCP made it easy to give AI tools and agents real capabilities.
                It did not make it easy to govern them.
              </p>
              <p>
                We built a faithful MCP catalog and runtime on a modern stack,
                then added the governance, audit, and federation layers a
                production org actually needs.
              </p>
              <p>
                The result is one secure edge for every tool and agent — so
                adopting AI doesn&apos;t mean giving up control.
              </p>
            </div>
            <div>
              <p className="font-script -rotate-3 text-4xl text-[#2b2d2d]">
                the team
              </p>
              <p className="mt-2 text-sm text-grey">Maintainers · Arcessa</p>
            </div>
          </FadeIn>
        </Container>
      </section>

      <section className="border-b border-grey/10 py-24">
        <Container>
          <div className="mb-12 max-w-2xl">
            <SectionLabel>What we believe</SectionLabel>
            <Heading className="mt-4 text-4xl sm:text-5xl">
              Adopt AI tools without giving up control.
            </Heading>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {cards.map((card, i) => (
              <FadeIn
                key={card.title}
                delay={i * 60}
                className="rounded-2xl border border-grey/15 bg-bg-soft p-8"
              >
                <CardIcon i={i} />
                <h3 className="mt-5 text-lg font-medium text-heading">
                  {card.title}
                </h3>
                <p className="mt-2 text-grey">{card.body}</p>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
