"use client";

import { Check, X } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const CAN_ITEMS = [
  "Investigate and explain operational, technical or account issues",
  "Route issues to the correct owner and team",
  "Explain policy, compliance and market rules",
  "Provide evidence and reasoning for decisions",
  "Connect you with review/appeal paths where applicable",
];

const CANNOT_ITEMS = [
  "Edit booking or trip history directly",
  "Change your earnings balance or settlement statement",
  "Override quality scores or material consequences without review",
  "Modify driver or vehicle eligibility documents",
  "Make unsupported commitments on behalf of Zoiko Rides",
];

export function SupportCanAndCannotSection() {
  return (
    <section className="bg-[#F8FAFC] py-16 sm:py-24 border-y border-stone-200/70">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-12">
        {/* Header */}
        <ScrollReveal className="flex flex-col items-center text-center gap-3">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-zinc-900 leading-tight">
            What support can and cannot change
          </h2>
          <p className="text-slate-600 text-base font-normal font-sans max-w-xl">
            Clear boundaries protect operational consistency, audit integrity, and regulatory compliance.
          </p>
        </ScrollReveal>

        {/* 2 Side-by-Side Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Support CAN */}
          <ScrollReveal delay={0.05} className="h-full">
            <div className="h-full p-8 bg-white rounded-3xl outline outline-2 outline-offset-[-2px] outline-stone-200 shadow-xs flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <div className="size-8 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center shrink-0">
                  <Check className="size-5 stroke-[2.5]" />
                </div>
                <h3 className="text-emerald-700 text-xl font-bold font-heading">
                  Support CAN
                </h3>
              </div>

              <div className="flex flex-col gap-4">
                {CAN_ITEMS.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="text-emerald-600 font-bold font-sans text-base shrink-0 pt-0.5">
                      ✓
                    </span>
                    <span className="text-slate-700 text-sm sm:text-base font-normal font-sans leading-relaxed">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Support CANNOT */}
          <ScrollReveal delay={0.1} className="h-full">
            <div className="h-full p-8 bg-white rounded-3xl outline outline-2 outline-offset-[-2px] outline-stone-200 shadow-xs flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <div className="size-8 bg-red-50 text-red-600 rounded-full flex items-center justify-center shrink-0">
                  <X className="size-5 stroke-[2.5]" />
                </div>
                <h3 className="text-red-700 text-xl font-bold font-heading">
                  Support CANNOT
                </h3>
              </div>

              <div className="flex flex-col gap-4">
                {CANNOT_ITEMS.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="text-red-600 font-bold font-sans text-base shrink-0 pt-0.5">
                      ✗
                    </span>
                    <span className="text-slate-700 text-sm sm:text-base font-normal font-sans leading-relaxed">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
