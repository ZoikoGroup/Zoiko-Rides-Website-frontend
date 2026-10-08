"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const NOT_MEANT = [
  "A vehicle is available right now",
  "Every product type is offered",
  "Every terminal or zone is covered",
  "A fixed or guaranteed price",
  "Whole-metro coverage beyond the airport",
];

const DETAIL_ROWS = [
  { label: "Code", value: "SGF" },
  { label: "Geography", value: "Springfield, Missouri, US" },
  { label: "Scope", value: "Standard rideshare pickup" },
  { label: "Limitation", value: "Accessible vehicles not confirmed" },
  { label: "Pickup Guide", value: "Available →", href: "/pickup-guide" },
];

export function CoverageMeaningSection() {
  return (
    <section className="bg-[#F6F7FB] px-6 py-16 sm:px-12 sm:py-20 lg:px-20 lg:py-20 xl:px-[140px]">
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <ScrollReveal className="flex flex-col gap-4">
          <p className="text-[13px] font-semibold font-heading tracking-[0.26px] text-[#2F5BFF]">
            WHAT &quot;SERVED&quot; MEANS
          </p>
          <h2 className="text-2xl font-bold font-heading tracking-[-0.3px] text-[#0E1320] sm:text-3xl lg:text-[36px]">
            An approved publication for a stated scope — nothing more
            <span className="lg:hidden">.</span>
          </h2>
          <p className="max-w-[540px] text-base font-sans leading-[1.6] text-[#4B5468] lg:text-[16.5px]">
            &quot;Served&quot; means an airport has an approved public service
            publication for a stated scope and effective period. It does not
            mean:
          </p>

          <ul className="flex flex-col gap-3 pt-1.5">
            {NOT_MEANT.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <span className="shrink-0 text-[13.5px] text-[#C4362B]">
                  ✕
                </span>
                <span className="text-[13.5px] font-sans text-[#4B5468]">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </ScrollReveal>

        <ScrollReveal
          delay={0.1}
          className="flex flex-col gap-4 rounded-2xl border border-[#E4E7EF] bg-white p-6 sm:p-[26px]"
        >
          <span className="text-[13.5px] font-semibold font-sans text-[#1E9E6B]">
            ✓ Available
          </span>
          <h3 className="text-[17px] font-bold font-heading text-[#0E1320]">
            Springfield–Branson National Airport
          </h3>

          <div className="flex flex-col">
            {DETAIL_ROWS.map((row, index) => (
              <div
                key={row.label}
                className={`flex items-center justify-between gap-4 py-2.5 ${
                  index > 0 ? "border-t border-[#E4E7EF]" : ""
                }`}
              >
                <span className="text-[13.5px] font-sans text-[#4B5468]">
                  {row.label}
                </span>
                {"href" in row && row.href ? (
                  <Link
                    href={row.href}
                    className="text-[13.5px] font-sans font-medium text-[#2F5BFF] hover:underline"
                  >
                    {row.value}
                  </Link>
                ) : (
                  <span className="text-[13.5px] font-sans text-[#0E1320]">
                    {row.value}
                  </span>
                )}
              </div>
            ))}
          </div>

          <Link
            href="/schedule-ride"
            className="mt-2 inline-flex items-center justify-center rounded-full bg-[#2F5BFF] px-[22px] py-[10.5px] text-sm font-semibold font-heading text-white transition-colors hover:bg-[#2449d6]"
          >
            Schedule a ride
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
