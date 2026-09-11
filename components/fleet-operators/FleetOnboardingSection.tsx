"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const ONBOARDING_STEPS = [
  {
    step: 1,
    title: "Operator profile",
    description: "Identify operating model and markets at a high level.",
  },
  {
    step: 2,
    title: "Legal & operating evidence",
    description: "Provide licence, insurance and applicable operator documentation.",
  },
  {
    step: 3,
    title: "Commercial/SLA review",
    description: "Contract and SLA acceptance is part of onboarding evaluation.",
  },
  {
    step: 4,
    title: "Integration tier",
    description:
      "Determine API, connector or managed path based on capability and market support.",
  },
  {
    step: 5,
    title: "Driver/vehicle readiness",
    description: "Registries, verification status, capability tags and assignment setup.",
  },
  {
    step: 6,
    title: "Capacity & service readiness",
    description: "Shift roster, commitments, service zones and exception handling.",
  },
  {
    step: 7,
    title: "Quality & certification",
    description: "Quality floors and integration conformance review where applicable.",
  },
  {
    step: 8,
    title: "Production enablement",
    description: "Approved market activation after required gates are satisfied.",
  },
];

export function FleetOnboardingSection() {
  return (
    <section className="bg-white py-16 sm:py-20 overflow-hidden border-t border-[#F1F5F9]">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="mx-auto max-w-[1160px] flex flex-col justify-start items-center gap-10">
          {/* Header */}
          <ScrollReveal className="text-center max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#0F172A] leading-tight">
              How onboarding works
            </h2>
            <p className="mt-4 text-base sm:text-lg font-normal text-[#64748B] text-center font-sans leading-relaxed">
              Fleet operator onboarding follows a source-backed sequence. No step duration is
              guaranteed; all gates depend on market policy and contract readiness.
            </p>
          </ScrollReveal>

          {/* Banner Image */}
          <ScrollReveal delay={0.1} className="w-full">
            <div className="relative aspect-[1159/500] w-full rounded-2xl overflow-hidden shadow-sm border border-[#E2E8F0]">
              <Image
                src="/images/fleet-operators/Rectangle 2.png"
                alt="Fleet onboarding overview"
                fill
                className="object-cover"
              />
            </div>
          </ScrollReveal>

          {/* 8 Step Cards Grid */}
          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ONBOARDING_STEPS.map((item, index) => (
              <ScrollReveal
                key={item.step}
                delay={index * 0.05}
                className="h-full"
              >
                <div className="h-full bg-[#0B1B4F]/[0.03] hover:bg-[#0B1B4F]/[0.06] transition-colors rounded-2xl p-6 sm:p-8 flex items-start gap-5 border border-slate-100">
                  {/* Number Badge */}
                  <div className="h-12 w-12 shrink-0 bg-[#245DFF] text-white rounded-2xl flex items-center justify-center text-lg font-bold font-heading shadow-sm">
                    {item.step}
                  </div>

                  {/* Text Details */}
                  <div className="flex flex-col gap-2">
                    <h3 className="text-lg sm:text-xl font-bold font-heading text-[#0F172A] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm font-normal text-[#64748B] font-sans leading-relaxed">
                      {item.description}
                    </p>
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
