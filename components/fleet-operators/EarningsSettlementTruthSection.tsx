"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const SETTLEMENT_CARDS = [
  {
    title: "Passenger Pricing",
    description: "Customer fare for the trip.",
  },
  {
    title: "Driver/Fleet Earnings",
    description: "Fleet operator share calculated separately from passenger fare.",
  },
  {
    title: "Platform Economics",
    description: "Zoiko Rides infrastructure and operations cost basis.",
  },
];

export function EarningsSettlementTruthSection() {
  return (
    <section className="bg-white py-16 sm:py-20 overflow-hidden border-t border-[#F1F5F9]">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="mx-auto max-w-[1160px] flex flex-col justify-start items-center gap-8">
          {/* Header */}
          <ScrollReveal className="text-center max-w-[700px]">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#0F172A] leading-tight">
              Earnings and settlement truth
            </h2>
            <p className="mt-4 text-base sm:text-lg font-normal text-[#64748B] font-sans leading-relaxed">
              Fleet earnings, driver compensation and Zoiko Rides platform economics are separate
              financial engines.
            </p>
          </ScrollReveal>

          {/* 3 Engine Cards */}
          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-2">
            {SETTLEMENT_CARDS.map((item, index) => (
              <ScrollReveal
                key={item.title}
                delay={index * 0.1}
                className="h-full"
              >
                <div className="h-full bg-[#F8FAFC] rounded-[20px] p-8 text-center flex flex-col items-center justify-center gap-3.5 border border-slate-100">
                  <h3 className="text-xl font-bold font-heading text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="text-sm font-normal text-[#64748B] font-sans leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Settlement Governance Callout Box */}
          <ScrollReveal delay={0.2} className="w-full">
            <div className="w-full bg-white rounded-[20px] p-6 sm:p-8 outline outline-1 outline-offset-[-1px] outline-[#E2E8F0] shadow-sm">
              <p className="text-sm sm:text-base font-normal text-[#64748B] font-sans leading-relaxed">
                <strong className="font-bold text-[#0F172A]">Settlement governance:</strong> Fleet
                settlement is derived from the mobility ledger. Exact fees, payout cycles and
                settlement rails are determined through approved commercial and financial contracts.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
