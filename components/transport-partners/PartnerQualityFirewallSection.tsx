"use client";

import { Check } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FIREWALL_ROWS = [
  {
    dimension: "Reliability",
    measure: "Acceptance, no-show, cancellation rates",
    governed: true,
  },
  {
    dimension: "Safety",
    measure: "Incident reporting and verification",
    governed: true,
  },
  {
    dimension: "Accessibility",
    measure: "Capability accuracy and fulfillment",
    governed: true,
  },
  {
    dimension: "Vehicle Quality",
    measure: "Condition, inspections, complaints",
    governed: true,
  },
  {
    dimension: "Integration Health",
    measure: "API uptime, data accuracy",
    governed: true,
  },
  {
    dimension: "Financial Integrity",
    measure: "Settlement accuracy, reconciliation",
    governed: true,
  },
];

export function PartnerQualityFirewallSection() {
  return (
    <section className="bg-[#0B1536] text-white py-16 sm:py-20 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="mx-auto max-w-[1160px] flex flex-col justify-start items-center gap-10">
          {/* Header */}
          <ScrollReveal className="text-center max-w-[850px]">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white leading-tight">
              Partner Quality Firewall
            </h2>
            <p className="mt-4 text-base sm:text-lg font-normal text-white/90 font-sans leading-relaxed">
              We measure what matters. Reliability, safety, accessibility, vehicle quality,
              integration health, and financial integrity.
            </p>
          </ScrollReveal>

          {/* Table Container */}
          <ScrollReveal delay={0.1} className="w-full">
            <div className="w-full bg-white rounded-2xl overflow-hidden shadow-xl border border-slate-200">
              {/* Table Header */}
              <div className="bg-[#1D4ED8] text-white px-6 sm:px-8 py-5 grid grid-cols-12 gap-4 items-center text-sm sm:text-base font-bold font-heading">
                <div className="col-span-4 sm:col-span-4 text-left">Quality Dimension</div>
                <div className="col-span-6 sm:col-span-6 text-left">What We Measure</div>
                <div className="col-span-2 sm:col-span-2 text-center">Governed By</div>
              </div>

              {/* Table Rows */}
              <div className="divide-y divide-slate-100 text-[#0F172A]">
                {FIREWALL_ROWS.map((row) => (
                  <div
                    key={row.dimension}
                    className="px-6 sm:px-8 py-5 grid grid-cols-12 gap-4 items-center hover:bg-slate-50/80 transition-colors"
                  >
                    <div className="col-span-4 sm:col-span-4 text-sm sm:text-base font-bold font-heading text-[#0F172A]">
                      {row.dimension}
                    </div>
                    <div className="col-span-6 sm:col-span-6 text-xs sm:text-sm font-normal text-[#64748B] font-sans">
                      {row.measure}
                    </div>
                    <div className="col-span-2 sm:col-span-2 flex justify-center">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                        <Check className="h-4 w-4 stroke-[3]" />
                      </div>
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
