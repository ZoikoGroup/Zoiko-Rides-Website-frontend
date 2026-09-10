"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FINANCE_CARDS = [
  {
    icon: "/images/business-overview/SVG (6).png",
    title: "Cost centers & billing entities",
    description:
      "Attribute travel costs through supported organization finance structures, where enabled.",
  },
  {
    icon: "/images/business-overview/SVG (8).png",
    title: "Governed billing",
    description:
      "Charges and statements derive from canonical trip and financial truth — never estimated on this page.",
  },
  {
    icon: "/images/business-overview/SVG (10).png",
    title: "Statements & reports",
    description:
      "Access statements and reports where self-service is enabled; approved finance delivery otherwise.",
  },
];

export function CostAllocationSection() {
  return (
    <section className="py-20 bg-[#F7F8F9] border-b border-[#E5E7EB]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Section Header */}
          <div className="mb-12">
            <div className="text-xs font-semibold tracking-tight text-[#64748B] font-heading uppercase">
              FINANCE
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1528] font-heading leading-10">
              Cost allocation, billing &amp; reports
            </h2>
          </div>

          {/* 3 Cards Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {FINANCE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#E5E7EB] p-6 flex flex-col justify-start items-start gap-2 shadow-xs hover:shadow-md transition-shadow duration-200"
                >
                  <div className="size-9 bg-[#F1F5F9] rounded-xl flex items-center justify-center text-[#245DFF] shrink-0 mb-1">
                    <img className="w-5 h-5" src={card.icon}/>
                  </div>

                  <h3 className="text-base font-bold text-[#0B1528] font-heading leading-6 pt-1">
                    {card.title}
                  </h3>

                  <p className="text-sm font-normal text-[#64748B] font-sans leading-5">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Bottom Card with Pricing CTA */}
          <div className="px-7 py-5 bg-white rounded-[20px] outline outline-1 outline-offset-[-1px] outline-[#E5E7EB] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-xs">
            <p className="text-sm font-normal text-[#64748B] font-sans max-w-xl">
              Plan names, included features, rates and commercial terms belong to Pricing — this
              overview never states amounts.
            </p>

            <Link
              href="/business-pricing"
              className="px-6 py-3.5 bg-transparent hover:bg-slate-100 text-[#0B1528] rounded-[999px] outline outline-1 outline-offset-[-1px] outline-[#0B1528] text-base font-semibold font-heading shrink-0 inline-flex justify-center items-center transition-colors"
            >
              See Pricing
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
