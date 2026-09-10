"use client";

import { Info } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const CONTRACT_POINTS = [
  {
    title: "Contract terms",
    description:
      "Duration, renewal and cancellation terms are source - controlled by your agreement — never inferred here.",
  },
  {
    title: "Minimum commitment",
    description:
      "Shown only when an approved amount, unit and scope actually apply to your organization.",
  },
  {
    title: "Implementation & onboarding",
    description:
      "Setup steps reflect the approved process — we don't invent a dedicated team or fee.",
  },
];

export function ContractSlaSection() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Header */}
          <div className="mb-12 text-center">
            <div className="text-xs font-semibold tracking-tight text-[#64748B] font-heading uppercase">
              GOOD TO KNOW
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1528] font-heading leading-tight">
              Contract, SLA &amp; implementation
            </h2>
          </div>

          {/* 3 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CONTRACT_POINTS.map((item) => (
              <div
                key={item.title}
                className="p-6 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#E5E7EB] flex flex-col justify-start items-start gap-2.5 shadow-xs hover:shadow-md transition-shadow"
              >
                <h3 className="text-sm font-bold text-[#0B1528] font-heading leading-5">
                  {item.title}
                </h3>
                <p className="text-xs font-normal text-[#64748B] font-sans leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom Orange Alert Callout */}
          <div className="mt-8 max-w-4xl mx-auto p-4 bg-[#FFF7ED] rounded-xl outline outline-1 outline-offset-[-1px] outline-[#FED7AA] flex items-start gap-3">
            <Info className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
            <p className="text-xs font-normal text-[#C2410C] font-sans leading-5">
              &quot;Guaranteed&quot; or &quot;reserved&quot; service levels only apply where a real
              operational assurance and contractual remedy exist. Support response times are set by
              Support, not promised on this page.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
