"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const assuranceSteps = [
  { label: "Requested", active: false },
  { label: "Capacity pending", active: false },
  { label: "Capacity reserved", active: true },
  { label: "Supply confirmed", active: false },
  { label: "Driver preassigned", active: false },
  { label: "Driver confirmed", active: false },
  { label: "En route", active: false },
  { label: "Fulfilled / Failed", active: false },
];

export default function ScheduledAssuranceSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0A1128] py-16 sm:py-20 md:py-24">
      {/* Background Subtle Gradient & Glow */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0A1128] via-[#0E1B3D] to-[#0A1128] opacity-95" />

      <ScrollReveal className="relative mx-auto flex w-full max-w-[1360px] flex-col gap-10 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[800px] flex-col items-start gap-3">
          <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-indigo-300">
            SCHEDULED ASSURANCE
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-white sm:text-4xl">
            Protection against fulfillment risk — not a guarantee
          </h2>
          <p className="font-sans text-base leading-relaxed text-[#A5B4CB] sm:text-lg">
            Assurance reflects capacity confidence, timing context and replacement depth, without exposing internal risk scoring.
          </p>
        </div>

        {/* Progression Pills Grid/Flex */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          {assuranceSteps.map((step, index) => (
            <div
              key={index}
              className={`rounded-[10px] px-4 py-3 font-sans text-xs font-semibold transition-all duration-200 ${
                step.active
                  ? "bg-white text-blue-600 shadow-md ring-2 ring-blue-600"
                  : "border border-white/15 bg-white/[0.06] text-slate-300 hover:bg-white/[0.1] hover:text-white"
              }`}
            >
              {step.label}
            </div>
          ))}
        </div>

        {/* Informational Callout */}
        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4">
          <span className="h-2 w-2 shrink-0 rounded-full bg-amber-400" />
          <p className="font-sans text-xs leading-relaxed text-indigo-200 sm:text-sm">
            &ldquo;Capacity pending&rdquo; is never shown as confirmed, and no named driver appears until the current authoritative assignment exists.
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}
