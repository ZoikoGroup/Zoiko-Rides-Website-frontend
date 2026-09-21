"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { FileCheck, SquareCheck } from "lucide-react";

export function AccessibilityStatementEvidenceConformanceSection() {
  return (
    <section className="w-full bg-white border-b border-stone-200 py-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="w-full max-w-[1160px] flex flex-col justify-start items-start gap-7">
          <ScrollReveal>
            <div className="w-full max-w-[760px] flex flex-col justify-start items-start gap-3">
              <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
                Evidence &amp; conformance
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-tight sm:leading-10">
                What&apos;s actually been verified
              </h2>
            </div>
          </ScrollReveal>

          {/* Centered Empty/Status State Card */}
          <ScrollReveal delay={0.08} className="w-full max-w-[640px]">
            <div className="w-full px-6 py-8 bg-neutral-50 rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-200 flex flex-col items-center text-center gap-2 shadow-sm">
              <div className="size-8 rounded-full bg-stone-200/60 flex items-center justify-center text-gray-500 mb-1">
                <SquareCheck className="size-4 text-gray-500" />
              </div>
              <h3 className="text-zinc-900 text-base font-bold font-['Inter'] leading-6">
                Formal public conformance evidence not established in supplied source
              </h3>
              <p className="text-gray-500 text-xs font-normal font-['Inter'] leading-5 max-w-[460px]">
                We won&apos;t claim a specific standard, level, or test scope until an approved audit or evaluation exists. Once it does, we&apos;ll publish the standard, version, tested surfaces, evaluator, and date here — exactly as approved, not summarized more favorably.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
