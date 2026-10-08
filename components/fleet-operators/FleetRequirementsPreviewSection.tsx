"use client";

import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const REQUIREMENTS = [
  "Operator and legal setup",
  "Insurance and liability",
  "Drivers and vehicles",
  "Integration capability",
  "Operations and capacity",
  "Quality, safety and compliance",
];

export function FleetRequirementsPreviewSection() {
  return (
    <section className="bg-white py-16 sm:py-20 overflow-hidden border-t border-[#F1F5F9]">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="mx-auto max-w-[1160px] flex flex-col justify-start items-start gap-8">
          {/* Header */}
          <ScrollReveal className="max-w-[750px]">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#0F172A] leading-tight">
              Requirements preview
            </h2>
            <p className="mt-4 text-base sm:text-lg font-normal text-[#64748B] font-sans leading-relaxed">
              Fleet operator requirements vary by market and operating model. The dedicated
              Requirements page provides the source-approved categories for your jurisdiction.
            </p>
          </ScrollReveal>

          {/* 6 Requirements Cards Grid */}
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {REQUIREMENTS.map((req, index) => (
              <ScrollReveal
                key={req}
                delay={index * 0.05}
                className="h-full"
              >
                <div className="h-full bg-white rounded-[20px] p-6 sm:p-8 outline outline-1 outline-offset-[-1px] outline-[#E2E8F0] hover:outline-[#CBD5E1] transition-all duration-200 shadow-sm flex items-center gap-4 sm:gap-6">
                  <div className="h-8 w-8 shrink-0 text-emerald-600 flex items-center justify-center">
                    <Check className="h-5 w-5 stroke-[2.5]" />
                  </div>
                  <span className="text-base sm:text-lg font-medium text-[#0F172A] font-sans">
                    {req}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* CTA Link Button */}
          <ScrollReveal delay={0.2}>
            <Link
              href="/fleet-and-partner-requirements"
              className="mt-4 h-12 px-8 py-3.5 bg-white hover:bg-slate-50 text-[#245DFF] rounded-2xl outline outline-2 outline-offset-[-2px] outline-[#245DFF] text-base font-bold font-heading inline-flex items-center justify-center gap-2 transition-all duration-200"
            >
              Review operator requirements
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
