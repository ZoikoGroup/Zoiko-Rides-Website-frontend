"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface MatchState {
  dotColor: string;
  title: string;
  description: string;
}

const matchStates: MatchState[] = [
  {
    dotColor: "#ffb15c",
    title: "Matching",
    description: "Checking capability against your requirement.",
  },
  {
    dotColor: "#34c778",
    title: "Matched",
    description: "A verified vehicle meets your requirement.",
  },
  {
    dotColor: "#2457ff",
    title: "Rechecking",
    description: "Reassignment triggered a fresh capability check.",
  },
  {
    dotColor: "#ff5e1a",
    title: "Unmatched",
    description: "No verified vehicle currently meets it.",
  },
  {
    dotColor: "#9294ab",
    title: "Unknown",
    description: "Capability data isn't currently available to confirm.",
  },
];

export default function CapabilityMatchingSection() {
  return (
    <section id="capability-matching" className="w-full bg-[#f5f4f1] py-16 sm:py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-12 px-6 sm:px-10 lg:px-[140px]">
        {/* Header */}
        <div className="flex max-w-[720px] flex-col items-start gap-3">
          <span className="font-['Inter'] text-[13px] font-semibold uppercase tracking-[0.78px] text-[#2457ff]">
            Capability Matching
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-[-0.4px] text-[#12131c] sm:text-4xl md:text-[40px] md:leading-[46px]">
            Matched against verified capability, not a guess
          </h2>
          <p className="font-['Inter'] text-base leading-relaxed text-[#5a5c6b] sm:text-[16.5px] sm:leading-[25.58px]">
            Your structured requirement is checked against verified vehicle
            capability and policy — hard-filtered where a requirement demands
            it, and re-checked automatically if you&apos;re ever reassigned.
          </p>
        </div>

        {/* Match state cards */}
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {matchStates.map((state) => (
            <div
              key={state.title}
              className="flex flex-col items-center gap-1.5 rounded-2xl border border-[#e4e2dc] bg-white px-[18px] py-[22px] text-center"
            >
              <span
                className="size-3 shrink-0 rounded-[6px]"
                style={{ backgroundColor: state.dotColor }}
              />
              <h3 className="pt-1.5 font-['Space_Grotesk'] text-[15px] font-bold text-[#12131c]">
                {state.title}
              </h3>
              <p className="font-['Inter'] text-[12.5px] leading-[19.38px] text-[#5a5c6b]">
                {state.description}
              </p>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
