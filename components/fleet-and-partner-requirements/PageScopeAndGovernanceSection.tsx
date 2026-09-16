"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const establishedItems = [
  "General qualification categories",
  "Common eligibility criteria",
  "General process overview",
  "Market-variable considerations",
];

const notEstablishedItems = [
  "Legal roles or contracting status",
  "Financial terms or earnings",
  "Insurance coverage promises",
  "Approval or operational readiness",
];

const governanceNotes = [
  {
    title: "Roles are separately determined.",
    description:
      "Operator-of-record, merchant, payor, insurance bearer and other roles are independently established during contracting — not by this page.",
  },
  {
    title: "Financial truth is ledger-derived.",
    description:
      "Settlements, earnings and payouts are governed by actual transaction data — not by published requirements.",
  },
  {
    title: "Insurance wording is source approved.",
    description:
      "We identify evidence categories only — never specific coverage amounts, policy terms or insurers.",
  },
  {
    title: "Requirements are versioned.",
    description:
      "Criteria can change. Superseded requirements are not silently rewritten — changes are tracked.",
  },
];

export default function PageScopeAndGovernanceSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20 md:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col gap-12 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[850px] flex-col items-start gap-3">
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-[#0A1128] sm:text-4xl md:text-[42px]">
            What this page does and doesn&apos;t establish
          </h2>
          <p className="font-sans text-base leading-relaxed text-slate-600 sm:text-lg">
            Understanding what Requirements covers and what it doesn&apos;t is important.
          </p>
        </div>

        {/* Two Scope Cards */}
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2">
          {/* Card 1: This page establishes */}
          <div className="flex flex-col justify-start rounded-2xl border border-slate-200 border-l-8 border-l-emerald-500 bg-white p-8 shadow-xs">
            <h3 className="font-['Space_Grotesk'] text-lg font-bold text-emerald-600 sm:text-xl">
              ✓ This page establishes
            </h3>

            <ul className="mt-5 flex flex-col gap-3.5">
              {establishedItems.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="font-sans text-base font-bold text-emerald-600">
                    →
                  </span>
                  <span className="font-sans text-sm font-normal text-[#0A1128] sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card 2: This page does NOT establish */}
          <div className="flex flex-col justify-start rounded-2xl border border-slate-200 border-l-8 border-l-rose-600 bg-white p-8 shadow-xs">
            <h3 className="font-['Space_Grotesk'] text-lg font-bold text-rose-600 sm:text-xl">
              ✗ This page does NOT establish
            </h3>

            <ul className="mt-5 flex flex-col gap-3.5">
              {notEstablishedItems.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="font-sans text-base font-bold text-rose-600">
                    →
                  </span>
                  <span className="font-sans text-sm font-normal text-[#0A1128] sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Important Governance Notes */}
        <div className="flex flex-col gap-6 rounded-2xl border border-slate-200 border-l-4 border-l-blue-600 bg-slate-50/80 p-8 shadow-xs sm:p-10">
          <h3 className="font-['Space_Grotesk'] text-xl font-bold text-blue-600 sm:text-2xl">
            Important governance notes
          </h3>

          <div className="flex flex-col gap-5">
            {governanceNotes.map((note, index) => (
              <div key={index} className="flex items-start gap-3">
                <span className="mt-0.5 shrink-0 font-sans text-base font-bold text-blue-600">
                  →
                </span>
                <div className="flex flex-col gap-1 sm:flex-row sm:gap-2">
                  <span className="shrink-0 font-sans text-sm font-bold text-[#0A1128] sm:text-base sm:w-64">
                    {note.title}
                  </span>
                  <span className="font-sans text-sm font-normal leading-relaxed text-[#1E293B] sm:text-base">
                    {note.description}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
