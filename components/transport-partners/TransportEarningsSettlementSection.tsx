"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const SETTLEMENT_ITEMS = [
  {
    icon:"/images/fleet-transport/icon (1).png",
    title: "Your Earnings",
    description: "Calculated from completed trips and premium services.",
  },
  {
    icon:"/images/fleet-transport/icon (3).png",
    title: "Platform Economics",
    description: "Separate from your share. Transparent to all partners.",
  },
  {
    icon:"/images/fleet-transport/icon (2).png",
    title: "Settlement Statement",
    description: "Ledger-derived. Always accurate and auditable.",
  },
];

export function TransportEarningsSettlementSection() {
  return (
    <section className="bg-[#0B1536] text-white py-16 sm:py-20 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="mx-auto max-w-[1160px] flex flex-col justify-start items-center gap-10">
          {/* Header */}
          <ScrollReveal className="text-center max-w-[800px]">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white leading-tight">
              Transparent earnings and settlement
            </h2>
            <p className="mt-4 text-base sm:text-lg font-normal text-white/90 font-sans leading-relaxed">
              Your earnings are calculated independently. Settlement comes from the mobility ledger—no
              invented fees or schedules.
            </p>
          </ScrollReveal>

          {/* 3 Translucent Cards */}
          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {SETTLEMENT_ITEMS.map((item, index) => (
              <ScrollReveal
                key={item.title}
                delay={index * 0.1}
                className="h-full"
              >
                <div className="h-full bg-white/10 hover:bg-white/[0.14] transition-colors rounded-2xl p-8 text-center flex flex-col items-center justify-center gap-3 border border-white/10 shadow-sm">
                  <div className="flex gap-2">
                  <img src={item.icon}></img>
                  <h3 className="text-xl font-bold font-heading text-white">
                    {item.title}
                  </h3></div>
                  <p className="text-xs sm:text-sm font-normal text-white/80 font-sans leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
