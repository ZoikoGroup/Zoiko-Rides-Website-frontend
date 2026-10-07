"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const STEPS = [
  {
    title: "Schedule a ride",
    description:
      "Shown only when the airport's service state permits — your final eligibility is always revalidated during booking.",
    button: "Schedule a ride",
    variant: "filled" as const,
    href: "/schedule-ride",
  },
  {
    title: "Airport rides",
    description:
      "General education about how airport pickup and drop-off works on Zoiko Rides — not airport-specific.",
    button: "Learn more",
    variant: "outline" as const,
    href: "/airport-rides",
  },
  {
    title: "Pickup guide",
    description:
      "Linked only when source-backed guidance exists for this airport — we never duplicate those instructions here.",
    button: "Open pickup guide",
    variant: "outline" as const,
    href: "/pickup-guide",
  },
];

export function NextStepsSection() {
  return (
    <section className="bg-[#F6F7FB] px-6 py-14 sm:px-12 sm:py-[68px] lg:px-20 xl:px-[140px]">
      <div className="mx-auto flex max-w-[1160px] flex-col gap-8">
        <ScrollReveal className="flex flex-col gap-3">
          <p className="text-[13px] font-semibold font-heading tracking-[0.26px] text-[#2F5BFF]">
            WHAT TO DO NEXT
          </p>
          <h2 className="text-2xl font-bold font-heading tracking-[-0.3px] text-[#0E1320] sm:text-3xl lg:text-[30px]">
            Three approved paths from here.
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <ScrollReveal key={step.title} delay={index * 0.05} className="h-full">
              <div className="flex h-full flex-col rounded-[14px] border border-[#E4E7EF] bg-white p-[22px]">
                <h3 className="pb-2 text-[15.5px] font-bold font-heading text-[#0E1320]">
                  {step.title}
                </h3>
                <p className="flex-1 pb-5 text-[13px] font-sans leading-[1.6] text-[#4B5468]">
                  {step.description}
                </p>
                {step.variant === "filled" ? (
                  <Link
                    href={step.href}
                    className="inline-flex items-center justify-center rounded-full bg-[#2F5BFF] px-[22px] py-[10.5px] text-sm font-semibold font-heading text-white transition-colors hover:bg-[#2449d6]"
                  >
                    {step.button}
                  </Link>
                ) : (
                  <Link
                    href={step.href}
                    className="inline-flex items-center justify-center rounded-full border border-[#0E1320] px-[22px] py-[10.5px] text-sm font-semibold font-heading text-[#0E1320] transition-colors hover:bg-[#0E1320] hover:text-white"
                  >
                    {step.button}
                  </Link>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
