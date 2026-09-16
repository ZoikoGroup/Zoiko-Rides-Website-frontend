"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const domains = [
  {
    title: "Safety Case",
    description:
      "Owns the incident: evidence, escalation, disposition and appeal. Not an insurance claim.",
    highlight: false,
  },
  {
    title: "Insurance claim",
    description:
      "May reference the same trip period as a separate domain. No coverage or payout promise is made here.",
    highlight: true,
  },
  {
    title: "General support",
    description:
      "Handles ordinary service issues. Billing questions route to Business Support/Finance, not Safety.",
    highlight: false,
  },
];

export default function ClaimsBoundaryThreeDomainsSection() {
  return (
    <section className="relative w-full bg-white py-20 sm:py-24 border-t border-stone-200">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-start gap-12 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[760px] flex-col items-start gap-3">
          <span className="font-sans text-xs font-semibold uppercase tracking-wider text-blue-600">
            Claims Boundary
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Three domains, linked but not interchangeable
          </h2>
        </div>

        {/* 3 Domain Cards */}
        <div className="w-full overflow-hidden rounded-2xl border border-stone-200 shadow-sm">
          <div className="grid grid-cols-1 divide-y divide-stone-200 md:grid-cols-3 md:divide-x md:divide-y-0">
            {domains.map((item, index) => (
              <div
                key={index}
                className={`flex flex-col justify-start gap-3 p-8 transition-colors ${
                  item.highlight ? "bg-indigo-50/70" : "bg-white"
                }`}
              >
                <h3 className="font-['Space_Grotesk'] text-lg font-bold text-zinc-900">
                  {item.title}
                </h3>
                <p className="font-sans text-sm leading-relaxed text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
