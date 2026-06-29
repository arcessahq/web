"use client";

import { useState } from "react";

const features = [
  {
    name: "Policy Engine",
    body: "Allow, block, or require approval on any tool, server, or agent — evaluated at call time, with an approval queue and auto-resume.",
  },
  {
    name: "Observability",
    body: "A durable audit trail and usage rollups for every invocation, powered by a ClickHouse event pipeline over NATS.",
  },
  {
    name: "Federation",
    body: "Register upstream MCP gateways, handshake over SSE or stdio, probe their health, and pull every tool into one catalog.",
  },
  {
    name: "Agent Gateway",
    body: "Register agents, publish their cards, and route agent-to-agent invocations through the same governance and audit as tools.",
  },
  {
    name: "Console",
    body: "A governed self-serve surface where developers browse, try, and debug MCP tools without leaving policy behind.",
  },
];

export function FeatureTabs() {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
      <ul className="flex flex-col gap-1">
        {features.map((f, i) => (
          <li key={f.name}>
            <button
              onClick={() => setActive(i)}
              className={`w-full rounded-lg px-4 py-3 text-left text-[15px] transition-colors ${
                active === i
                  ? "bg-tertiary text-heading"
                  : "text-grey hover:bg-ink/[0.03]"
              }`}
            >
              {f.name}
            </button>
          </li>
        ))}
      </ul>

      <div className="flex min-h-[260px] flex-col justify-center rounded-2xl border border-grey/15 bg-bg-soft p-8">
        <p className="text-xs font-medium text-brand">{features[active].name}</p>
        <p className="mt-3 max-w-lg text-xl text-heading">
          {features[active].body}
        </p>
      </div>
    </div>
  );
}
