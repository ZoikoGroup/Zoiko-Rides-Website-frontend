"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function AccessibilityHumanGovernanceSection() {
  return (
    <section className="w-full bg-white py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-start gap-10 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col items-start gap-3">
          <span className="font-['Space_Grotesk'] text-xs font-semibold tracking-wider text-blue-600 uppercase">
            ACCESSIBLE BY DESIGN, HUMAN-GOVERNED
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-gray-900 sm:text-4xl md:text-[40px]">
            Built to WCAG 2.2 AA, reviewed by people — not just algorithms
          </h2>
          <p className="max-w-[700px] font-sans text-base font-normal leading-relaxed text-slate-600">
            Accessibility here is a release requirement, not a visual afterthought.
          </p>
        </div>

        {/* 2 Cards Grid */}
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2">
          {/* Card 1: Accessible by design */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 shadow-sm transition-all duration-200 hover:shadow-md">
            <div>
              <h3 className="font-['Space_Grotesk'] text-xl font-bold text-gray-900">
                Accessible by design
              </h3>
              <p className="mt-3 font-sans text-xs sm:text-sm font-normal leading-relaxed text-slate-600">
                Large targets, visible focus, screen-reader announcements, keyboard operation, and safety guidance that never depends on fine motor precision, hidden gestures, or sound alone.
              </p>
            </div>
          </div>

          {/* Card 2: Human-governed decisions */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 shadow-sm transition-all duration-200 hover:shadow-md">
            <div>
              <h3 className="font-['Space_Grotesk'] text-xl font-bold text-gray-900">
                Human-governed decisions
              </h3>
              <p className="mt-3 font-sans text-xs sm:text-sm font-normal leading-relaxed text-slate-600">
                AI may triage, summarize and flag anomalies — it does not autonomously resolve serious incidents or permanently deactivate a driver. A signal triggers review, not automatic guilt.
              </p>
            </div>

            {/* Badges Flow */}
            <div className="mt-6 flex flex-wrap items-center gap-2 pt-2">
              <span className="rounded-full border border-slate-300 bg-white px-3.5 py-1 font-sans text-xs font-semibold text-gray-800 shadow-xs">
                Signal
              </span>
              <span className="font-sans text-xs font-semibold text-gray-400">→</span>
              <span className="rounded-full border border-slate-300 bg-white px-3.5 py-1 font-sans text-xs font-semibold text-gray-800 shadow-xs">
                Triage
              </span>
              <span className="font-sans text-xs font-semibold text-gray-400">→</span>
              <span className="rounded-full border border-emerald-600 bg-emerald-50 px-3.5 py-1 font-sans text-xs font-semibold text-emerald-700 shadow-xs">
                Human review
              </span>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
