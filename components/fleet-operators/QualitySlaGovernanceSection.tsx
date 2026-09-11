"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const QUALITY_PILLARS = [
  {
    title: "Reliability",
    description: "Acceptance, no-show, cancellation and pickup punctuality.",
  },
  {
    title: "Safety",
    description: "Reportable incidents and verification exceptions.",
  },
  {
    title: "Accessibility",
    description: "Capability accuracy and accessible fulfillment.",
  },
  {
    title: "Vehicle quality",
    description: "Inspection status, condition audits and complaints.",
  },
  {
    title: "Integration health",
    description: "API uptime, data accuracy and system conformance.",
  },
  {
    title: "Financial integrity",
    description: "Settlement accuracy and reconciliation.",
  },
];

export function QualitySlaGovernanceSection() {
  return (
    <section className="bg-white py-16 sm:py-20 overflow-hidden border-t border-[#F1F5F9]">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="mx-auto max-w-[1160px] flex flex-col justify-start items-start gap-8">
          {/* Header */}
          <ScrollReveal className="max-w-xl">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#0F172A] leading-tight">
              Quality and SLA governance
            </h2>
            <p className="mt-4 text-base sm:text-lg font-normal text-[#64748B] font-sans leading-relaxed">
              Partner Quality Firewall evaluates fleet performance across multiple dimensions.
              Material consequences include evidence review and appeal opportunities.
            </p>
          </ScrollReveal>

          {/* 6 Metric Cards */}
          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {QUALITY_PILLARS.map((pillar, index) => (
              <ScrollReveal
                key={pillar.title}
                delay={index * 0.05}
                className="h-full"
              >
                <div className="h-full bg-white rounded-[20px] p-8 outline outline-1 outline-offset-[-1px] outline-[#E2E8F0] hover:outline-[#CBD5E1] transition-all duration-200 shadow-sm flex flex-col gap-3.5">
                  <h3 className="text-xl font-bold font-heading text-[#0F172A]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm font-normal text-[#64748B] font-sans leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
