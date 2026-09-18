"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const APPLICABILITY_ITEMS = [
  {
    title: "Who this applies to",
    description:
      "Riders, drivers, fleet users, business users, visitors, or partners — only where a specific approved Terms document says so.",
  },
  {
    title: "Which service",
    description:
      "The exact service or product scope this document governs, not every Zoiko Rides or Zoiko Group product by default.",
  },
  {
    title: "Market",
    description:
      "Only the markets and jurisdictions this version is approved for — availability elsewhere isn't implied.",
  },
  {
    title: "Legal entity",
    description:
      "The verified contracting entity for this scope, shown only once confirmed.",
  },
];

export function TermsApplicabilitySection() {
  return (
    <section className="bg-white border-b border-stone-200 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-10">
              Applicability &amp; contract hierarchy
            </h2>
            <p className="mt-3 text-base text-gray-600 font-['Inter'] leading-6">
              Which Terms apply depends on your role, the service you&apos;re using, and your market — we don&apos;t assume one document covers everyone.
            </p>
          </div>
        </ScrollReveal>

        {/* Stacked Card */}
        <ScrollReveal delay={0.1}>
          <div className="mt-8 max-w-3xl rounded-xl bg-neutral-50 border border-stone-200 divide-y divide-stone-200 shadow-sm overflow-hidden">
            {APPLICABILITY_ITEMS.map((item) => (
              <div key={item.title} className="p-4 sm:px-6 sm:py-4">
                <div className="text-xs font-semibold text-zinc-900 font-['Inter'] leading-5">
                  {item.title}
                </div>
                <div className="mt-1 text-sm text-gray-600 font-['Inter'] leading-5">
                  {item.description}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
