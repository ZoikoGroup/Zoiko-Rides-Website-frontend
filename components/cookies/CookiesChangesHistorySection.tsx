"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const EVOLUTION_ITEMS = [
  {
    title: "Current version",
    description: "In effect now for this scope, reflecting the latest published technology registry.",
    isCurrent: true,
  },
  {
    title: "Additions, removals & corrections",
    description: "Tracked against the registry, not silently edited into the current text.",
    isCurrent: false,
  },
  {
    title: "Historical versions",
    description: "Preserved and clearly marked as superseded.",
    isCurrent: false,
  },
  {
    title: "Source outage",
    description: "If the registry can't be reached, we say so plainly rather than showing stale or guessed data.",
    isCurrent: false,
  },
];

export function CookiesChangesHistorySection() {
  return (
    <section className="bg-stone-100 border-b border-stone-200 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl">
            <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
              Changes &amp; history
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-10">
              How this notice evolves
            </h2>
          </div>
        </ScrollReveal>

        {/* Evolution List */}
        <ScrollReveal delay={0.1}>
          <div className="mt-8 max-w-3xl divide-y divide-stone-200">
            {EVOLUTION_ITEMS.map((item) => (
              <div key={item.title} className="py-4 flex items-start gap-4">
                <div className="mt-1.5 flex items-center justify-center shrink-0">
                  <div
                    className={`size-2.5 rounded-full ${
                      item.isCurrent ? "bg-blue-600 ring-4 ring-blue-100" : "bg-stone-300"
                    }`}
                  />
                </div>
                <div>
                  <div className="text-sm font-bold text-zinc-900 font-['Inter'] leading-6">
                    {item.title}
                  </div>
                  <div className="text-xs text-gray-600 font-['Inter'] leading-5">
                    {item.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
