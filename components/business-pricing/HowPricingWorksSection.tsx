"use client";

import Link from "next/link";
import { CircleCheck, Clock, Shield } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const STRUCTURE_CARDS = [
  {
    icon: CircleCheck,
    title: "What you can evaluate publicly",
    description:
      "Included capabilities, how ride usage is charged, and what billing and contract terms generally look like.",
  },
  {
    icon: Clock,
    title: "What's trip/usage dependent",
    description:
      "Actual ride charges always come from the current trip quote — never a page like this one.",
  },
  {
    icon: Shield,
    title: "What's defined by your agreement",
    description:
      "Negotiated rates, commitments and contract terms are set with your organization directly.",
  },
];

export function HowPricingWorksSection() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Header */}
          <div className="mb-10">
            <div className="text-xs font-semibold tracking-tight text-[#64748B] font-heading uppercase">
              HOW PRICING WORKS
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1528] font-heading leading-tight max-w-2xl">
              No public plan catalog — here&apos;s the actual structure
            </h2>
            <p className="mt-2 text-base font-normal text-[#64748B] font-sans max-w-3xl">
              Zoiko for Business doesn&apos;t publish fixed public plans today. Pricing is
              agreement-based, so here&apos;s exactly what that means.
            </p>
          </div>

          {/* Dark Container Box */}
          <div className="p-7 sm:p-9 bg-[#0B1320] rounded-[20px] flex flex-col gap-6 shadow-xl border border-slate-800">
            {/* 3 Columns Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {STRUCTURE_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="p-5 bg-[#131E32] rounded-2xl outline outline-1 outline-offset-[-1px] outline-slate-700/60 flex flex-col justify-start items-start gap-2.5"
                  >
                    <div className="w-8 h-8 bg-[#245DFF]/20 rounded-[10px] flex items-center justify-center text-[#60A5FA] shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>

                    <h3 className="text-sm font-bold text-white font-heading leading-5 pt-1">
                      {card.title}
                    </h3>

                    <p className="text-xs font-normal text-[#94A3B8] font-sans leading-5">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Bottom CTA bar */}
            <div className="pt-5 border-t border-slate-700/60 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <p className="text-sm text-[#94A3B8] font-sans max-w-xl leading-relaxed">
                To get an actual commercial proposal for your organization, create a Business account
                to start — we&apos;ll tell you what&apos;s needed at each step.
              </p>

              <Link
                href="/create-business-account"
                className="shrink-0 px-6 py-3.5 bg-[#245DFF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-[999px] text-base font-semibold font-heading transition-all duration-200 shadow-sm"
              >
                Create Business Account
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
