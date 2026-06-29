import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/button";
import { CTASection } from "@/components/cta-section";
import { Container, Heading, SectionLabel, Pill } from "@/components/ui";
import { FadeIn } from "@/components/fade-in";
import { APP_URL, DEMO_URL } from "@/lib/links";
import {
  products,
  getProduct,
  ctaHeadingFor,
} from "@/content/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.title,
    description: product.subtitle,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <>

      <section className="relative overflow-hidden border-b border-grey/10">
        <div className="bg-grid-tile pointer-events-none absolute inset-0 opacity-[0.4]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_30%,transparent,var(--color-bg))]" />
        <Container className="relative flex flex-col items-center py-28 text-center sm:py-32">
          {product.badge && (
            <FadeIn className="mb-4">
              <Pill>{product.badge}</Pill>
            </FadeIn>
          )}
          <FadeIn>
            <Heading as="h1" className="mx-auto max-w-3xl text-5xl sm:text-6xl">
              {product.title}
            </Heading>
          </FadeIn>
          <FadeIn delay={80}>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-grey">
              {product.subtitle}
            </p>
          </FadeIn>
          <FadeIn
            delay={160}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <Button variant="secondary" href={DEMO_URL}>
              Quickstart
            </Button>
            <Button href={APP_URL}>Star on GitHub</Button>
          </FadeIn>
        </Container>
      </section>

      <section className="border-b border-grey/10 py-24">
        <Container className="max-w-3xl">
          <SectionLabel>{product.label}</SectionLabel>
          <Heading className="mt-4 text-3xl sm:text-[2.75rem]">
            {product.framing}
          </Heading>
        </Container>
      </section>

      <section className="border-b border-grey/10 py-24">
        <Container>
          <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {product.features.map((f, i) => (
              <FadeIn key={f.title} delay={(i % 3) * 60}>
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-tertiary text-sm font-medium text-heading">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="text-lg font-medium text-heading">{f.title}</h3>
                <p className="mt-2 text-grey">{f.body}</p>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        heading={ctaHeadingFor(product)}
        subtitle="Open source under Apache 2.0 — self-host the whole control plane."
      />
    </>
  );
}
