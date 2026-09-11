"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const STATES = [
  {
    dot: "#1E9E6B",
    label: "Available",
    description: "Currently published for this scope",
  },
  {
    dot: "#B4790A",
    label: "Limited",
    description: "Published with a scope limitation",
  },
  {
    dot: "#FF6A2B",
    label: "Temporarily unavailable",
    description: "Published, not currently active",
  },
  {
    dot: "#9AA2B5",
    label: "Source unavailable / stale",
    description: "Can't confirm current state",
  },
  {
    dot: "#C7CCDA",
    label: "Not listed",
    description: "No published record found",
  },
];

export function PublicationStatesSection() {
  return (
    <section className="bg-[#F6F7FB] px-6 py-16 sm:px-12 sm:py-20 lg:px-20 lg:py-20 xl:px-[140px]">
      <div className="mx-auto flex max-w-[1160px] flex-col gap-5">
        <ScrollReveal className="flex items-end justify-between gap-6 lg:flex-col lg:items-start lg:gap-3">
          <div className="flex w-[38%] shrink-0 flex-col gap-2 lg:w-full lg:gap-3">
            <p className="text-[13px] font-semibold font-heading tracking-[0.26px] text-[#2F5BFF]">
              SERVICE STATE
            </p>
            <h2 className="text-2xl font-bold font-heading tracking-[-0.3px] text-[#0E1320] sm:text-3xl lg:text-[30px]">
              Five distinct states — never blended.
            </h2>
          </div>
          <p className="min-w-0 flex-1 text-sm font-sans leading-[1.6] text-[#4B5468] lg:max-w-[420px] lg:flex-none lg:text-[15px]">
            Only current, published records ever appear as current coverage.
            Stale positive coverage never shows as current.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-2 gap-3 pt-2 lg:grid-cols-5">
          {STATES.map((state, index) => (
            <ScrollReveal key={state.label} delay={index * 0.05}>
              <div className="flex h-full flex-col gap-1.5 rounded-[10px] border border-[#E4E7EF] p-3.5">
                <div className="flex items-center gap-1.5">
                  <span
                    className="size-2 shrink-0 rounded-[4px]"
                    style={{ backgroundColor: state.dot }}
                  />
                  <span className="text-[13px] font-bold font-heading text-[#0E1320]">
                    {state.label}
                  </span>
                </div>
                <p className="text-[12.5px] font-sans leading-[1.6] text-[#0E1320]">
                  {state.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
