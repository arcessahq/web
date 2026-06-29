import { FadeIn } from "@/components/fade-in";

const bars = [38, 52, 44, 61, 49, 70, 58, 66, 54, 72, 63, 80, 68];
const tabs = ["By policy", "By tool", "By agent", "Latency"];
const segments = ["Allowed", "Blocked", "Held", "p95"];

export function OutputWidget() {
  return (
    <FadeIn className="mx-auto w-full max-w-4xl">
      <div className="overflow-hidden rounded-2xl border border-grey/15 bg-bg-soft shadow-xl shadow-ink/5">
        <div className="flex flex-wrap items-center gap-2 border-b border-grey/10 px-5 py-3">
          {tabs.map((t, i) => (
            <span
              key={t}
              className={`rounded-md px-2.5 py-1 text-xs ${
                i === 0 ? "bg-brand/10 text-brand" : "text-grey"
              }`}
            >
              {t}
            </span>
          ))}
          <div className="ml-auto hidden gap-2 sm:flex">
            {segments.map((s, i) => (
              <span
                key={s}
                className={`rounded-md px-2.5 py-1 text-xs ${
                  i === 0 ? "bg-ink/5 text-ink" : "text-grey"
                }`}
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-sm text-grey">Governed invocations</p>
              <p className="font-display text-4xl font-light text-heading">
                1,243
                <span className="text-xl text-grey">/day</span>
              </p>
              <p className="mt-1 text-xs text-brand">99.1% allowed · 42 ms p95</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-grey">Tools cataloged</p>
              <p className="font-display text-3xl font-light text-heading">318</p>
            </div>
          </div>

          <div className="mt-6 flex h-36 items-end gap-1.5">
            {bars.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-sm bg-gradient-to-t from-brand/30 to-brand"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>

          <p className="mt-5 text-sm text-grey">
            Governed MCP invocations across every tool and agent, last 24 hours.
          </p>
        </div>
      </div>
    </FadeIn>
  );
}
