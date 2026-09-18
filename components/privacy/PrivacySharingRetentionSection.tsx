"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Info } from "lucide-react";

const SHARING_ITEMS = [
  {
    title: "Recipient categories",
    description:
      "Shared only with approved categories of recipients, for a specific purpose and scope — not sold broadly.",
  },
  {
    title: "Fleets & Zoiko Group",
    description:
      "Described only from approved sharing arrangements, not assumed.",
  },
  {
    title: "Service providers",
    description:
      "Named only where an approved public registry authorizes disclosure.",
  },
  {
    title: "Retention",
    description:
      "Governed by approved retention periods and criteria — including any legal, regulatory, or financial exceptions.",
  },
];

export function PrivacySharingRetentionSection() {
  return (
    <section id="sharing-retention" className="bg-white border-b border-stone-200 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-start gap-8">
        <ScrollReveal>
          <div className="max-w-3xl">
            <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
              Sharing &amp; retention
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-zinc-900 font-['Space_Grotesk'] leading-tight">
              Who we share data with, and for how long
            </h2>
          </div>
        </ScrollReveal>

        {/* 4-Row Stacked Table Card */}
        <ScrollReveal delay={0.1} className="w-full max-w-3xl">
          <div className="bg-white rounded-2xl border border-stone-200/90 shadow-[0_1px_3px_rgba(0,0,0,0.02)] divide-y divide-stone-200/80 overflow-hidden">
            {SHARING_ITEMS.map((item) => (
              <div
                key={item.title}
                className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-6"
              >
                <div className="w-44 shrink-0 text-xs sm:text-sm font-bold text-zinc-900 font-['Space_Grotesk']">
                  {item.title}
                </div>
                <div className="flex-1 text-xs sm:text-sm text-stone-600 font-['Inter'] leading-relaxed">
                  {item.description}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Callout Info Box */}
        <ScrollReveal delay={0.2} className="w-full max-w-3xl">
          <div className="p-4 rounded-xl bg-[#f8f7f5] border border-stone-200/80 flex items-start sm:items-center gap-3">
            <Info className="size-4 text-stone-400 shrink-0 mt-0.5 sm:mt-0" />
            <p className="text-xs sm:text-sm text-stone-500 font-['Inter'] leading-relaxed">
              We don&apos;t promise instant deletion across every system, including backups — deletion follows our approved retention and deletion process.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
