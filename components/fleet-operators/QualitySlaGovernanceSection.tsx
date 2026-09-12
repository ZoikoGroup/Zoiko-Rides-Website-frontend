"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const QUALITY_PILLARS = [
  {
    title: "Reliability",
    description: "Acceptance, no-show, cancellation and pickup punctuality.",
    image: "/images/fleet-operators/Rectangle 3.png",
  },
  {
    title: "Safety",
    description: "Reportable incidents and verification exceptions.",
    image: "/images/fleet-operators/Rectangle 3 (1).png",
  },
  {
    title: "Accessibility",
    description: "Capability accuracy and accessible fulfillment.",
    image: "/images/fleet-operators/Rectangle 3 (2).png",
  },
  {
    title: "Vehicle quality",
    description: "Inspection status, condition audits and complaints.",
    image: "/images/fleet-operators/Rectangle 3 (3).png",
  },
  {
    title: "Integration health",
    description: "API uptime, data accuracy and system conformance.",
    image: "/images/fleet-operators/Rectangle 3 (4).png",
  },
  {
    title: "Financial integrity",
    description: "Settlement accuracy and reconciliation.",
    image: "/images/fleet-operators/Rectangle 3 (5).png",
  },
];

export function QualitySlaGovernanceSection() {
  return (
    <section className="bg-white py-16 sm:py-20 overflow-hidden border-t border-[#F1F5F9]">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="mx-auto max-w-[1160px] flex flex-col justify-start items-center gap-8">
          {/* Header */}
          <ScrollReveal className="w-full text-center">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#0F172A] leading-10">
              Quality and SLA governance
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-base sm:text-lg font-normal text-[#64748B] font-sans leading-8">
              Partner Quality Firewall evaluates fleet performance across multiple dimensions.
              Material consequences include evidence review and appeal opportunities.
            </p>
          </ScrollReveal>

          {/* 6 Metric Cards Grid */}
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
            {QUALITY_PILLARS.map((pillar, index) => (
              <ScrollReveal
                key={pillar.title}
                delay={index * 0.05}
                className="h-full"
              >
                <div className="h-full bg-white rounded-[20px] p-6 sm:p-8 outline outline-1 outline-offset-[-1px] outline-[#E2E8F0] hover:outline-[#CBD5E1] transition-all duration-200 shadow-sm flex flex-col-reverse sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="flex-1 flex flex-col justify-start items-start gap-3.5 pr-2">
                    <h3 className="text-xl font-bold font-heading text-[#0F172A] leading-8">
                      {pillar.title}
                    </h3>
                    <p className="text-sm font-normal text-[#64748B] font-sans leading-6">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="relative w-full sm:w-60 lg:w-64 h-32 rounded-2xl overflow-hidden shrink-0">
                    <Image
                      src={pillar.image}
                      alt={pillar.title}
                      fill
                      className="object-cover rounded-2xl"
                      sizes="(max-width: 640px) 100vw, 256px"
                    />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

