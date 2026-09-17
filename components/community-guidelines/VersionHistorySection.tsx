"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const versionRows = [
  { label: "Current version", note: "Effective date from policy registry", highlighted: true },
  { label: "Previous version", note: "Historical — available on request" },
  { label: "Earlier versions", note: "Full history preserved in the policy registry" },
];

export default function VersionHistorySection() {
  return (
    <section id="version-history" className="w-full bg-[#f5f4f1] py-16 sm:py-24 lg:bg-[#f6f7fb]">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-12 px-6 sm:px-10 lg:px-[140px]">
        <div className="flex max-w-[760px] flex-col items-start gap-3">
          <span className="font-['Inter'] text-[13px] font-semibold uppercase tracking-[0.78px] text-[#2457ff]">
            Version History
          </span>
          <h2 className="font-['Space_Grotesk'] text-[28px] font-bold leading-[32.2px] tracking-[-0.28px] text-[#12131c] lg:text-[40px] lg:leading-[46px] lg:tracking-[-0.4px]">
            Every version, kept on record
          </h2>
          <p className="font-['Inter'] text-[16.5px] leading-[25.58px] text-[#5a5c6b]">
            Historical versions and translation parity are preserved —
            nothing is quietly edited out of the record.
          </p>
        </div>

        <div className="w-full overflow-hidden rounded-[14px] border border-[#e4e2dc] bg-white lg:rounded-2xl">
          {versionRows.map((row, idx) => (
            <div
              key={row.label}
              className={`flex flex-row items-start gap-3 px-6 py-4 lg:items-center lg:justify-between ${
                row.highlighted ? "bg-[#eef0fd] lg:bg-[#fbfbff]" : ""
              } ${idx !== versionRows.length - 1 ? "border-b border-[#e4e2dc]" : ""}`}
            >
              <span className="w-[76px] shrink-0 font-['Inter'] text-sm font-semibold leading-[21.7px] text-[#12131c] lg:w-auto">
                {row.label}
              </span>
              <span className="flex-1 font-['Inter'] text-sm leading-[21.7px] text-[#5a5c6b] lg:flex-none">
                {row.note}
              </span>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
