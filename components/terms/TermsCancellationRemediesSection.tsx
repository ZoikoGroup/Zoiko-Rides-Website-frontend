"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const REMEDIES_ITEMS = [
  {
    title: "Cancellation rights",
    description:
      "Governed by the approved clause for your actor type, product, and market.",
  },
  {
    title: "Failed fulfilment",
    description:
      "Links to the canonical rebooking or remedy path rather than describing an outcome here.",
  },
  {
    title: "Evidence",
    description:
      "Booking, trip, and payment records remain the source of truth — this page doesn&apos;t compute an outcome on its own.",
  },
];

export function TermsCancellationRemediesSection() {
  return (
    <section className="bg-white border-b border-stone-200 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-10">
              Cancellation, failed fulfilment &amp; remedies
            </h2>
          </div>
        </ScrollReveal>

        {/* Warning Notice Card */}
        <ScrollReveal delay={0.08}>
          <div className="mt-6 max-w-3xl rounded-2xl bg-stone-100 border border-stone-200 p-5 flex items-start gap-4">
            <div className="size-5 rounded-md bg-stone-200 flex items-center justify-center shrink-0 mt-0.5 text-zinc-700">
              <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <p className="text-sm font-['Inter'] leading-6 text-gray-600">
              <strong className="font-bold text-zinc-900">What this section doesn&apos;t do:</strong> it doesn&apos;t invent cancellation windows, fees, or refund eligibility. Those come from the approved cancellation and pricing policy for your booking, market, and role — shown exactly as published, never estimated here.
            </p>
          </div>
        </ScrollReveal>

        {/* Stacked Card */}
        <ScrollReveal delay={0.16}>
          <div className="mt-6 max-w-3xl rounded-xl border border-stone-200 divide-y divide-stone-200 shadow-sm overflow-hidden">
            {REMEDIES_ITEMS.map((item) => (
              <div key={item.title} className="p-4 sm:px-6 sm:py-4">
                <div className="text-xs font-semibold text-zinc-900 font-['Inter'] leading-5">
                  {item.title}
                </div>
                <div
                  className="mt-1 text-sm text-gray-600 font-['Inter'] leading-5"
                  dangerouslySetInnerHTML={{ __html: item.description }}
                />
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
