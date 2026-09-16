"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function CostAttributionAccessibilitySafetySection() {
  return (
    <section className="w-full bg-white py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-start gap-8 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col items-start gap-3">
          <span className="font-['Space_Grotesk'] text-xs font-semibold tracking-wider text-zinc-600 uppercase">
            STRUCTURED, NOT ASSUMED
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl md:text-[40px]">
            Cost attribution, accessibility &amp; safety
          </h2>
        </div>

        {/* Top 2 Cards: Cost Attribution & Accessibility */}
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2">
          {/* Card 1: Cost attribution & billing */}
          <div className="flex flex-col justify-between rounded-[20px] bg-gray-900 p-6 sm:p-8 shadow-lg">
            <div>
              <h3 className="font-['Space_Grotesk'] text-lg font-bold text-white sm:text-xl">
                Cost attribution &amp; billing
              </h3>
              <p className="mt-3 font-sans text-xs sm:text-sm text-gray-400 leading-relaxed">
                Conceptual cost-center and billing-entity labels connect to your organization&apos;s finance source of truth. Self-service depth for statements and reports is maturity- and contract-dependent — manual delivery may be valid initially.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full bg-white/10 px-3 py-1 font-sans text-xs font-semibold text-slate-200">
                Cost center
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 font-sans text-xs font-semibold text-slate-200">
                Billing entity
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 font-sans text-xs font-semibold text-slate-200">
                Statement handoff
              </span>
            </div>
          </div>

          {/* Card 2: Accessibility */}
          <div className="flex flex-col justify-between rounded-[20px] bg-gray-900 p-6 sm:p-8 shadow-lg">
            <div>
              <h3 className="font-['Space_Grotesk'] text-lg font-bold text-white sm:text-xl">
                Accessibility
              </h3>
              <p className="mt-3 font-sans text-xs sm:text-sm text-gray-400 leading-relaxed">
                Assistance and capability needs are structured requirements, matched where available — never a claim of universal accessible-vehicle availability.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full bg-white/10 px-3 py-1 font-sans text-xs font-semibold text-slate-200">
                Wheelchair access
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 font-sans text-xs font-semibold text-slate-200">
                Service animal
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 font-sans text-xs font-semibold text-slate-200">
                Communication preference
              </span>
            </div>
          </div>
        </div>

        {/* Bottom 2 Cards: Safety & Support */}
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2">
          {/* Card 3: Safety (accented with yellow outline) */}
          <div className="flex flex-col justify-between rounded-[20px] border border-yellow-500/40 bg-gray-900 p-6 sm:p-8 shadow-lg">
            <h3 className="font-['Space_Grotesk'] text-lg font-bold text-white sm:text-xl">
              Safety
            </h3>
            <p className="mt-3 font-sans text-xs sm:text-sm text-gray-400 leading-relaxed">
              Urgent safety stays an independent, always-reachable path — never represented as general support.
            </p>
          </div>

          {/* Card 4: Support */}
          <div className="flex flex-col justify-between rounded-[20px] border border-gray-800 bg-gray-900 p-6 sm:p-8 shadow-lg">
            <h3 className="font-['Space_Grotesk'] text-lg font-bold text-white sm:text-xl">
              Support
            </h3>
            <p className="mt-3 font-sans text-xs sm:text-sm text-gray-400 leading-relaxed">
              Non-emergency issues route through configured Support — a distinct destination from Safety.
            </p>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
