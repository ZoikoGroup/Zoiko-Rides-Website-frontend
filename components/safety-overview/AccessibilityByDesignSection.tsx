"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const pills = [
  "Capability matching",
  "Communication preferences",
  "Extra time at pickup",
  "Accessible safety controls",
];

export default function AccessibilityByDesignSection() {
  return (
    <section className="w-full bg-[#f5f4f1] py-16 sm:py-[70px]">
      <ScrollReveal className="mx-auto flex w-full max-w-[1760px] flex-col items-start gap-5 px-6 sm:px-10 lg:px-[140px]">
        <span className="font-['Space_Grotesk'] text-[13px] font-semibold uppercase tracking-[0.26px] text-[#6b6e76]">
          A core capability, not a checkbox
        </span>
        <h2 className="max-w-[600px] font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-[-0.38px] text-[#12131c] sm:text-4xl md:text-[40px] md:leading-[42.56px]">
          Accessibility-by-design
        </h2>

        <div className="flex w-full flex-col items-stretch gap-9 rounded-[20px] border border-[#e4e2db] bg-white p-6 sm:p-9 lg:flex-row lg:items-center lg:gap-11">
          <div className="flex w-full flex-col items-start gap-3 lg:flex-1">
            <p className="font-['Inter'] text-[14.5px] leading-[23.2px] text-[#4b4e57]">
              Accessibility is a core mobility capability and matching input.
              Requirements can be set per-booking and/or as a persistent
              profile, matched to needed capability where supply and market
              evidence support it.
            </p>
            <p className="font-['Inter'] text-[14.5px] leading-[23.2px] text-[#4b4e57]">
              Urgent safety actions are built to be keyboard, screen-reader
              and touch accessible — never dependent on color, motion, audio
              or gesture alone. Accessibility and disability-related needs
              receive restricted, purpose-based treatment; we ask about
              functional assistance needs, not diagnosis.
            </p>

            <div className="flex flex-wrap items-start gap-2 pt-1.5">
              {pills.map((pill) => (
                <span
                  key={pill}
                  className="rounded-full bg-[#e6f9f6] px-3 py-1.5 font-['Inter'] text-[11.5px] font-semibold text-[#2457ff]"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          <div className="relative h-[220px] w-full shrink-0 overflow-hidden rounded-[20px] sm:h-[260px] lg:h-[280px] lg:flex-1">
            <Image
              src="/images/safety-overview/accessible-vehicle-wheelchair-assist.jpg"
              alt="A companion assists a rider using a wheelchair up to a Zoiko Rides vehicle"
              fill
              unoptimized
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
