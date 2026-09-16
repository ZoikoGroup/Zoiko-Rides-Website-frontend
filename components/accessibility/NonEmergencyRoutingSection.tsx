"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface RoutingRow {
  situation: string;
  goesTo: string;
  why: string;
  highlight?: boolean;
}

const routingRows: RoutingRow[] = [
  {
    situation: "Immediate safety concern",
    goesTo: "Accessible SOS",
    why: "Priority path, independent of general support.",
    highlight: true,
  },
  {
    situation: "A match didn't work as expected",
    goesTo: "Report an issue",
    why: "Standard support handling, with your case context attached.",
  },
  {
    situation: "Question about setting up preferences",
    goesTo: "Accessibility support / FAQ",
    why: "Self-serve first, human help if it's still unclear.",
  },
];

export default function NonEmergencyRoutingSection() {
  return (
    <section className="w-full bg-[#f6f7fb] py-16 sm:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-10 px-6 sm:px-10 lg:px-[140px]">
        {/* Header */}
        <div className="flex max-w-[720px] flex-col items-start gap-3">
          <span className="font-['Inter'] text-[13px] font-semibold uppercase tracking-[0.78px] text-[#2457ff]">
            Where To Go
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-[-0.4px] text-[#12131c] sm:text-4xl md:text-[40px] md:leading-[46px]">
            Support, without turning every issue into a case
          </h2>
        </div>

        {/* Table */}
        <div className="w-full overflow-hidden rounded-[14px] border border-[#e4e2dc]">
          {/* Table header */}
          <div className="grid grid-cols-1 gap-4 bg-[#f2f4ff] px-6 py-[18px] sm:grid-cols-[1.4fr_1fr_1.8fr]">
            <span className="font-['Inter'] text-xs font-bold uppercase tracking-[0.48px] text-[#5a5c6b]">
              Situation
            </span>
            <span className="hidden font-['Inter'] text-xs font-bold uppercase tracking-[0.48px] text-[#5a5c6b] sm:block">
              Goes to
            </span>
            <span className="hidden font-['Inter'] text-xs font-bold uppercase tracking-[0.48px] text-[#5a5c6b] sm:block">
              Why
            </span>
          </div>

          {/* Table rows */}
          {routingRows.map((row) => (
            <div
              key={row.situation}
              className="grid grid-cols-1 gap-2 border-t border-[#e4e2dc] bg-white px-6 py-[18px] sm:grid-cols-[1.4fr_1fr_1.8fr] sm:items-center sm:gap-4"
            >
              <span className="font-['Inter'] text-[14.5px] font-semibold text-[#12131c]">
                {row.situation}
              </span>
              <span
                className={`font-['Inter'] text-sm ${
                  row.highlight ? "font-bold text-[#ff5e1a]" : "font-normal text-[#12131c]"
                }`}
              >
                {row.goesTo}
              </span>
              <span className="font-['Inter'] text-[13px] text-[#5a5c6b]">{row.why}</span>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
