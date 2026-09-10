"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const COVERAGE_ITEMS = [
  {
    title: "Organization Identity",
    description: "Business structure, ownership, and operational details",
  },
  {
    title: "Operating Licences",
    description: "Required transportation and operational permits",
  },
  {
    title: "Insurance Requirements",
    description: "Commercial insurance and coverage verification",
  },
  {
    title: "Service Footprint",
    description: "Operating areas and geographic scope",
  },
  {
    title: "Technical Profile",
    description: "Integration requirements and technology specifications",
  },
  {
    title: "Commercial Setup",
    description: "Settlement, financial, and commercial terms",
  },
];

export function WhatOnboardingCoversSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Image */}
          <ScrollReveal className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[550px] overflow-hidden rounded-[20px] bg-zinc-100 shadow-md">
              <Image
                src="/images/fleets-and-transport-partners/Background.png"
                alt="What onboarding covers"
                width={550}
                height={450}
                className="h-[380px] w-full rounded-[20px] object-cover sm:h-[450px]"
              />
            </div>
          </ScrollReveal>

          {/* Right Column: Title & Checklist */}
          <ScrollReveal delay={0.15} className="lg:col-span-7">
            <div>
              <h2 className="text-3xl font-bold text-zinc-900 sm:text-4xl">
                What onboarding covers
              </h2>

              <div className="mt-8 space-y-3.5">
                {COVERAGE_ITEMS.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-2xl border-2 border-brand-blue bg-[#f4f7ff] p-4 sm:p-5 transition-all hover:bg-blue-50/80 hover:shadow-sm"
                  >
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-xl bg-brand-blue text-white shadow-sm">
                      <Check className="h-3.5 w-3.5 stroke-[3]" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-zinc-900 leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-zinc-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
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
