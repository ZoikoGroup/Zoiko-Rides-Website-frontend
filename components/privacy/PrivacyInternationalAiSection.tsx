"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const DISCLOSURES = [
  {
    title: "International transfers",
    description:
      "Published only where residency and cross-border transfer terms are approved for your market.",
  },
  {
    title: "Automated processing / AI",
    description:
      "Disclosed only where an approved processing activity actually uses it — never inferred from our systems in general.",
  },
  {
    title: "Minors",
    description:
      "Minimum-age and parental-consent rules are not yet published for this scope.",
  },
];

export function PrivacyInternationalAiSection() {
  return (
    <section id="international-ai" className="bg-[#f8f7f5] border-b border-stone-200 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        {/* Centered Header */}
        <ScrollReveal>
          <div className="text-center max-w-2xl">
            <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
              International, AI &amp; changes
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-zinc-900 font-['Space_Grotesk'] leading-tight">
              A few more things worth knowing
            </h2>
          </div>
        </ScrollReveal>

        {/* 3 Stacked Disclosures Card */}
        <ScrollReveal delay={0.1} className="w-full max-w-3xl mt-10">
          <div className="bg-white rounded-2xl border border-stone-200/90 shadow-[0_1px_3px_rgba(0,0,0,0.02)] divide-y divide-stone-200/80 overflow-hidden">
            {DISCLOSURES.map((item) => (
              <div
                key={item.title}
                className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-6"
              >
                <div className="w-48 shrink-0 text-xs sm:text-sm font-bold text-zinc-900 font-['Space_Grotesk']">
                  {item.title}
                </div>
                <div className="flex-1 text-xs sm:text-sm text-stone-600 font-['Inter'] leading-relaxed">
                  {item.description}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Version Comparison Card */}
        <ScrollReveal delay={0.2} className="w-full max-w-3xl mt-6">
          <div className="bg-white rounded-2xl border border-stone-200/90 shadow-[0_1px_3px_rgba(0,0,0,0.02)] grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-stone-200/80 overflow-hidden">
            <div className="p-5 sm:p-6 flex items-start gap-3.5">
              <div className="size-2.5 rounded-full bg-blue-600 mt-1 shrink-0" />
              <div>
                <div className="text-sm font-bold text-zinc-900 font-['Space_Grotesk']">
                  Current notice
                </div>
                <div className="text-xs text-stone-500 font-['Inter'] mt-0.5">
                  In effect now for this scope.
                </div>
              </div>
            </div>
            <div className="p-5 sm:p-6 flex items-start gap-3.5">
              <div className="size-2.5 rounded-full bg-stone-300 mt-1 shrink-0" />
              <div>
                <div className="text-sm font-bold text-zinc-900 font-['Space_Grotesk']">
                  Historical notices
                </div>
                <div className="text-xs text-stone-500 font-['Inter'] mt-0.5">
                  Preserved and clearly marked as superseded.
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
