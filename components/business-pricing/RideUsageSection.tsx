"use client";

import { Car, MapPin, Receipt, Clock, FileCheck, Globe, type LucideIcon, Compass, Locate, CreditCard, Clock12, CircleCheck, CircleMinus } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface UsageFactor {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FACTORS: UsageFactor[] = [
  {
    icon: Clock,
    title: "Ride selection & trip context",
    description: "The exact amount comes from the trip quote, not this page.",
  },
  {
    icon: Locate,
    title: "Tolls, airport & local charges",
    description: "Trip and market dependent, shown at quote time.",
  },
  {
    icon: CreditCard,
    title: "Taxes",
    description: "Jurisdiction and invoice-authority dependent.",
  },
  {
    icon: Clock12,
    title: "Waiting, cancellation or no-show",
    description: "Governed by accepted rules and the current quote — never globalized.",
  },
  {
    icon: CircleCheck,
    title: "Negotiated business terms",
    description: "Authenticated organization agreement only — never public.",
  },
  {
    icon: CircleMinus,
    title: "Currency & localization",
    description:
      "Shown in source currency — never client-side converted into a different contractual amount.",
  },
];

export function RideUsageSection() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Header */}
          <div className="mb-10">
            <div className="text-xs font-semibold tracking-tight text-[#64748B] font-heading uppercase">
              RIDE USAGE
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1528] font-heading leading-tight">
              What can change the total
            </h2>
            <p className="mt-2 text-base font-normal text-[#64748B] font-sans max-w-3xl">
              The exact passenger amount always comes from the current trip quote — here&apos;s what
              can affect it.
            </p>
          </div>

          {/* 6 Cards Grid (2 cols on md/lg) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FACTORS.map((factor) => {
              const Icon = factor.icon;
              return (
                <div
                  key={factor.title}
                  className="p-5 rounded-xl outline outline-1 outline-offset-[-1px] outline-[#E5E7EB] flex items-start gap-4 bg-white hover:border-slate-300 transition-all duration-150"
                >
                  <div className="w-8 h-8 bg-[#FFF7ED] rounded-lg flex items-center justify-center text-[#EA580C] shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-[#0B1528] font-heading leading-5">
                      {factor.title}
                    </h3>
                    <p className="text-xs font-normal text-[#64748B] font-sans leading-relaxed mt-1">
                      {factor.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
