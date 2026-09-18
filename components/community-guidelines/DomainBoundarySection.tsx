"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const domains = [
  { title: "Safety Case", description: "Owns a safety incident and its evidence." },
  { title: "General support", description: "Handles ordinary service issues." },
  { title: "Privacy / DSAR", description: "Handles data-access and deletion requests." },
  { title: "Insurance claim", description: "A separate domain that may reference the same trip." },
];

export default function DomainBoundarySection() {
  return (
    <section className="w-full bg-[#191b2a] py-16 sm:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-12 px-6 sm:px-10 lg:px-[140px]">
        <div className="flex max-w-[760px] flex-col items-start gap-3">
          <span className="font-['Inter'] text-[13px] font-semibold uppercase tracking-[0.78px] text-[#8fa5ff]">
            Kept Distinct
          </span>
          <h2 className="font-['Space_Grotesk'] text-2xl font-bold leading-[27.6px] tracking-[-0.24px] text-white sm:text-[32px] sm:leading-[36.8px] sm:tracking-[-0.32px]">
            Four paths, never merged into one
          </h2>
        </div>

        <div className="grid w-full grid-cols-1 overflow-hidden rounded-2xl border border-[#e4e2dc] sm:grid-cols-2 lg:grid-cols-4">
          {domains.map((domain, idx) => (
            <div
              key={domain.title}
              className={`flex flex-col items-start gap-2 border-[#e4e2dc] bg-white px-5 py-6 ${
                idx < 3 ? "border-b sm:border-b-0" : ""
              } ${idx % 2 === 0 ? "sm:border-r" : ""} ${idx < 2 ? "sm:border-b sm:lg:border-b-0" : ""} ${
                idx < 3 ? "lg:border-r" : ""
              }`}
            >
              <h3 className="font-['Inter'] text-[15px] font-bold text-[#12131c]">
                {domain.title}
              </h3>
              <p className="font-['Inter'] text-[13px] leading-[20.15px] text-[#5a5c6b]">
                {domain.description}
              </p>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
