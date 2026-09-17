"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const APPLICABILITY_ITEMS = [
  {
    label: "Who",
    description:
      "Riders, drivers, fleet or business users, visitors, employees/candidates, or partners — only where an approved version covers that actor.",
  },
  {
    label: "Product / service",
    description:
      "The exact Zoiko Rides service this notice governs, shown for this scope.",
  },
  {
    label: "Market",
    description:
      "Only the markets and jurisdictions this version is approved for.",
  },
  {
    label: "Our role",
    description:
      "Shown as controller, processor, or joint controller only once that role is legally confirmed for this scope.",
  },
];

export function PrivacyApplicabilitySection() {
  return (
    <section id="applicability" className="bg-white border-b border-stone-200 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        {/* Centered Header */}
        <ScrollReveal>
          <div className="text-center max-w-2xl">
            <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
              Applicability
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-zinc-900 font-['Space_Grotesk'] leading-tight">
              Who this notice covers
            </h2>
            <p className="mt-3 text-sm sm:text-base text-stone-500 font-['Inter'] leading-relaxed">
              This notice applies to a specific scope — not automatically to every actor, product, or market.
            </p>
          </div>
        </ScrollReveal>

        {/* 4-Row Centered Card */}
        <ScrollReveal delay={0.1} className="w-full max-w-3xl mt-10">
          <div className="bg-white rounded-2xl border border-stone-200/90 shadow-[0_1px_3px_rgba(0,0,0,0.02)] divide-y divide-stone-200/80 overflow-hidden">
            {APPLICABILITY_ITEMS.map((item) => (
              <div
                key={item.label}
                className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-6"
              >
                <div className="w-40 shrink-0 text-xs sm:text-sm font-bold text-zinc-900 font-['Space_Grotesk']">
                  {item.label}
                </div>
                <div className="flex-1 text-xs sm:text-sm text-stone-600 font-['Inter'] leading-relaxed">
                  {item.description}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
