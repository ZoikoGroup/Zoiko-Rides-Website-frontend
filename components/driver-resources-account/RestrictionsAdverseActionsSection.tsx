"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const principles = [
  "A signal does not equal guilt. Failed checks trigger human review, not automatic punishment.",
  "Your case is documented with evidence and decision records.",
  "Permanent deactivation is not done autonomously; humans are involved in serious decisions.",
  "You have the right to understand why and to seek review.",
];

export default function RestrictionsAdverseActionsSection() {
  return (
    <section id="restrictions-and-adverse-actions" className="w-full bg-slate-50/60 py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center gap-12 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex w-full flex-col items-start gap-4">
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-[#0A1128] sm:text-4xl md:text-[40px]">
            Restrictions and adverse actions
          </h2>
          <p className="max-w-[850px] font-sans text-base font-normal text-slate-600 sm:text-lg">
            Restrictions are consequential decisions that affect your ability to drive. They are made fairly, with evidence, and with a path to review.
          </p>
        </div>

        {/* How Restrictions Work Red Border Card */}
        <div className="w-full rounded-2xl border-l-4 border-red-600 bg-gradient-to-r from-red-50/40 to-slate-50 p-8 shadow-sm">
          <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-red-600">
            How restrictions work
          </h3>
          <p className="mt-4 font-sans text-base font-normal leading-7 text-slate-700">
            A restriction is only placed when there is a governed reason. Reasons might include policy violations, safety signals, quality concerns, or other issues flagged by our systems.
          </p>

          <p className="mt-4 font-sans text-base font-bold text-[#0A1128]">
            Important principles:
          </p>

          <div className="mt-3 flex flex-col gap-3">
            {principles.map((principle, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center text-xs font-bold text-gray-600">
                  ✓
                </span>
                <span className="font-sans text-base font-normal text-slate-800">
                  {principle}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Appeals and Human Review Card */}
        <div className="flex w-full flex-col items-start gap-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:flex-row sm:items-center justify-between">
          <div className="max-w-[850px]">
            <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-[#0A1128]">
              Appeals and human review
            </h3>
            <p className="mt-2 font-sans text-base leading-7 text-slate-700">
              Where an eligible restriction has an approved review or appeal path, you can request that a human team re-examine your case. We use evidence-based decision records, so you can understand the basis.
            </p>
          </div>
          <Link
            href="/drive/support"
            className="shrink-0 items-center justify-center rounded-lg bg-blue-600 px-6 py-3.5 font-sans text-base font-semibold text-white shadow-md shadow-blue-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0"
          >
            Find out about appeals and review
          </Link>
        </div>
      </ScrollReveal>
    </section>
  );
}
