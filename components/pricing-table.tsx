"use client";

import { useState } from "react";
import { Button } from "./button";
import { tiers } from "@/content/pricing";
import { APP_URL } from "@/lib/links";

function Check() {
  return (
    <svg viewBox="0 0 16 16" className="mt-0.5 h-4 w-4 shrink-0 text-brand" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 8.5l3 3 6-7" />
    </svg>
  );
}

export function PricingTable() {
  const [yearly, setYearly] = useState(false);

  return (
    <div>

      <div className="mb-10 flex items-center justify-center gap-3">
        <button
          onClick={() => setYearly(false)}
          className={`rounded-md px-3 py-1.5 text-sm transition-colors ${!yearly ? "bg-ink/5 text-ink" : "text-grey"}`}
        >
          Monthly
        </button>
        <button
          onClick={() => setYearly(true)}
          className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-sm transition-colors ${yearly ? "bg-ink/5 text-ink" : "text-grey"}`}
        >
          Yearly
          <span className="rounded bg-brand/10 px-1.5 py-0.5 text-xs text-brand">
            Save 16.67%
          </span>
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className={`flex flex-col rounded-2xl border p-8 ${
              tier.highlighted
                ? "border-brand/40 bg-bg-soft shadow-lg shadow-ink/5"
                : "border-grey/15 bg-bg-soft"
            }`}
          >
            <h3 className="font-display text-2xl text-heading">{tier.name}</h3>
            <p className="mt-2 text-sm text-grey">{tier.description}</p>

            <div className="mt-6 flex items-baseline gap-1">
              <span className="font-display text-5xl font-light text-heading">
                {yearly ? tier.priceYearly : tier.priceMonthly}
              </span>
              {tier.unit && <span className="text-grey">{tier.unit}</span>}
            </div>

            <Button
              href={APP_URL}
              variant={tier.highlighted ? "primary" : "secondary"}
              className="mt-6 w-full"
            >
              {tier.cta}
            </Button>

            <p className="mt-8 mb-3 text-xs font-medium text-grey/70">
              {tier.featuresLabel}
            </p>
            <ul className="space-y-3">
              {tier.features.map((f) => (
                <li key={f} className="flex gap-2.5 text-[15px] text-heading">
                  <Check />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
