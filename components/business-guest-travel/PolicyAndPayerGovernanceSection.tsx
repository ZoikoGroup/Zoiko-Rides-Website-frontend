"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const stepperItems = [
  {
    step: "1",
    label: "Eligible to start",
    circleBg: "bg-blue-600 text-white",
    isActive: true,
  },
  {
    step: "2",
    label: "Draft",
    circleBg: "bg-gray-200 text-zinc-500",
    isActive: false,
  },
  {
    step: "3",
    label: "Policy checking",
    circleBg: "bg-gray-200 text-zinc-500",
    isActive: false,
  },
  {
    step: "!",
    label: "Policy blocked",
    circleBg: "bg-rose-200 text-rose-700",
    isActive: false,
    isBlocked: true,
  },
  {
    step: "4",
    label: "Approval pending*",
    circleBg: "bg-gray-200 text-zinc-500",
    isActive: false,
  },
  {
    step: "5",
    label: "Quote ready",
    circleBg: "bg-gray-200 text-zinc-500",
    isActive: false,
  },
];

export default function PolicyAndPayerGovernanceSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col gap-10 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[900px] flex-col items-start gap-3">
          <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-slate-500">
            GOVERNED, NOT AUTOMATIC
          </span>

          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-gray-900 sm:text-4xl">
            Policy, authorization &amp; payer
          </h2>

          <p className="font-sans text-base leading-relaxed text-slate-600 sm:text-lg">
            Organization policy can govern who may arrange, allowed products, timing, location, trip purpose, guest class, payer and approval — only where actually implemented.
          </p>
        </div>

        {/* Stepper Timeline */}
        <div className="relative w-full overflow-x-auto pb-4 pt-2">
          <div className="relative min-w-[760px] max-w-[1160px]">
            {/* Background Connector Line */}
            <div className="absolute left-[36px] right-[36px] top-[14px] h-[2px] -translate-y-1/2 bg-stone-200" />

            {/* Stepper Steps */}
            <div className="relative flex items-start justify-between">
              {stepperItems.map((item, index) => (
                <div
                  key={index}
                  className="flex w-28 flex-col items-center gap-2 text-center"
                >
                  <div
                    className={`relative z-10 flex h-7 w-7 items-center justify-center rounded-2xl font-['Inter'] text-xs font-bold shadow-xs ${item.circleBg}`}
                  >
                    {item.step}
                  </div>
                  <span className="font-['Inter'] text-xs font-bold text-gray-900">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Subtitle / Footnote */}
        <div className="-mt-4">
          <p className="font-sans text-xs text-slate-500">
            *Only shown when an actual approval workflow is configured.
          </p>
        </div>

        {/* Plain-English Callout Box */}
        <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center text-blue-600">
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="5" width="20" height="14" rx="2" />
              <line x1="2" y1="10" x2="22" y2="10" />
            </svg>
          </div>
          <p className="font-sans text-xs leading-relaxed text-slate-600 sm:text-sm">
            A policy block always shows a plain-English reason and a safe next step — never confidential rule logic. The guest is never assumed to be the payer; cost attribution is set by your organization&apos;s configuration.
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}
