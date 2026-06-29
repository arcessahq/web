import type { Metadata } from "next";
import { CTASection } from "@/components/cta-section";
import { Container, Heading } from "@/components/ui";
import { PricingTable } from "@/components/pricing-table";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Arcessa is open source (Apache 2.0) — self-host the full control plane for free. Managed cloud is coming soon; enterprise support on request.",
};

export default function PricingPage() {
  return (
    <>
      <section className="border-b border-grey/10 py-24">
        <Container>
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <Heading as="h1" className="text-5xl sm:text-6xl">
              Pricing
            </Heading>
            <p className="mt-5 text-grey">
              Arcessa is open source. Self-host the full control plane for free
              under Apache 2.0 — managed cloud is on the way.
            </p>
          </div>
          <PricingTable />
        </Container>
      </section>
      <CTASection />
    </>
  );
}
