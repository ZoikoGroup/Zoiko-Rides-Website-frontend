"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const RECONCILIATION_CARDS = [
  {
    title: "Earnings Basis",
    description:
      "How driver and partner earnings are calculated based on trips and market rules",
  },
  {
    title: "Statements",
    description:
      "Detailed settlement statements showing trips, earnings, and adjustments",
  },
  {
    title: "Settlement Lifecycle",
    description:
      "How settlements move from calculation through payment",
  },
  {
    title: "Adjustments",
    description:
      "How corrections and adjustments are recorded and applied",
  },
  {
    title: "Reconciliation",
    description:
      "Partner-initiated reconciliation and dispute resolution",
  },
  {
    title: "Financial Review",
    description:
      "Human review and appeals process for financial matters",
  },
];

export function EarningsSettlementReconciliationSection() {
  return (
    <section className="bg-zinc-50/70 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <h2 className="text-3xl font-bold text-zinc-900 sm:text-4xl">
            Earnings, Settlement &amp; Reconciliation
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base text-zinc-600 sm:text-lg">
            Understand how partner earnings, settlements, and financial reconciliation work—without
            exposing sensitive commercial details.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {RECONCILIATION_CARDS.map((card, idx) => (
            <ScrollReveal key={card.title} delay={idx * 0.08}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
                <div>
                  <h3 className="text-lg font-semibold text-zinc-900">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-zinc-600">
                    {card.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
