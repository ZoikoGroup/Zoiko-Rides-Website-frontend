"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface StatusRow {
  label: string;
  description: string;
}

const statusRows: StatusRow[] = [
  {
    label: "Current State",
    description:
      "All published coverage shown on this page is current and active from today's date.",
  },
  {
    label: "Expansion Plans",
    description:
      "Planned service areas appear in our mobile app and at signup. Dates may change based on operational readiness.",
  },
  {
    label: "Service Pauses",
    description:
      "If service is temporarily unavailable in an area, it will show here. We send notifications to affected riders.",
  },
];

export default function CoverageStatusAndChangesSection() {
  return (
    <section
      id="coverage-status-and-changes"
      className="w-full bg-[#fbfcff] py-14 sm:py-16 lg:py-20"
    >
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-8 px-[56px] sm:px-10 lg:px-[140px]">
        <div className="flex flex-col items-start gap-2 text-left lg:items-center lg:text-center">
          <h2 className="font-['Space_Grotesk'] text-[32px] font-bold leading-[51.2px] text-[#1a1d29] sm:text-4xl md:text-[40px] md:leading-[64px]">
            Coverage status and changes
          </h2>
          <p className="max-w-[700px] font-['Inter'] text-base leading-[25.6px] text-[#666]">
            How we handle coverage updates and what you should know about
            service changes.
          </p>
        </div>

        <div className="w-full overflow-hidden rounded-[16px] bg-white p-8 lg:rounded-[14px] lg:border-4 lg:border-[#e4e2dc] lg:p-0">
          <div className="flex flex-col gap-8 lg:gap-0">
            {statusRows.map((row, idx) => (
              <div
                key={row.label}
                className={`flex flex-col gap-[15px] lg:flex-row lg:items-start lg:justify-between lg:gap-8 lg:px-[22px] lg:py-4 ${
                  idx === 0 ? "lg:bg-[#fbfbff]" : ""
                } ${idx !== statusRows.length - 1 ? "lg:border-b lg:border-[#e4e2dc]" : ""}`}
              >
                <span className="w-full shrink-0 font-['Space_Grotesk'] text-base font-bold text-[#1a1d29] lg:w-[180px]">
                  {row.label}
                </span>
                <span className="font-['Inter'] text-sm leading-[22.4px] text-[#666] lg:flex-1">
                  {row.description}
                </span>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
