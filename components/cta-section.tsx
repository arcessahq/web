import { Button } from "./button";
import { Container } from "./ui";
import { FadeIn } from "./fade-in";
import { DEMO_URL, APP_URL } from "@/lib/links";

type CTASectionProps = {
  heading?: string;
  subtitle?: string;
};

export function CTASection({
  heading = "The open-source control plane for MCP.",
  subtitle = "Govern, discover, and observe every AI tool and agent across your org. Self-host it under Apache 2.0.",
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden bg-footer">
      <div className="bg-grid-tile pointer-events-none absolute inset-0 opacity-[0.04]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[1140px] -translate-x-1/2 -translate-y-1/2 opacity-30">
        <svg viewBox="0 0 1144 358" preserveAspectRatio="none" className="h-full w-full" fill="none">
          {[60, 180, 320, 480, 560].map((r, i) => (
            <ellipse
              key={i}
              cx="572"
              cy="179"
              rx={r}
              ry="178"
              stroke="var(--color-pink)"
              strokeWidth="0.75"
            />
          ))}
        </svg>
      </div>

      <Container className="relative flex flex-col items-center py-32 text-center sm:py-40">
        <FadeIn>
          <h2 className="font-display mx-auto max-w-3xl text-balance text-4xl font-light leading-[1.03] tracking-[-0.06em] text-cream sm:text-6xl">
            {heading}
          </h2>
        </FadeIn>
        <FadeIn delay={80}>
          <p className="mt-5 max-w-xl text-tertiary-2">{subtitle}</p>
        </FadeIn>
        <FadeIn delay={160} className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button variant="secondary-light" href={DEMO_URL}>
            Quickstart
          </Button>
          <Button href={APP_URL}>Star on GitHub</Button>
        </FadeIn>
      </Container>
    </section>
  );
}
