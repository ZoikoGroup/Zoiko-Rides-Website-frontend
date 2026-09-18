"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const ACCESSIBILITY_PILLS = [
  "Functional barrier",
  "Unmet assistance",
  "Communication need",
  "Pickup / waiting constraint",
];

export default function AccessibilityIssueFlowSection() {
  const handlePillClick = () => {
    const detailsSection = document.getElementById("topic-details");
    if (detailsSection) {
      detailsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="accessibility-flow" className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col px-6 sm:px-10 lg:px-16">
        {/* Stone Container Card */}
        <div className="flex flex-col items-center justify-center gap-10 rounded-[20px] border border-stone-200 bg-stone-100 p-6 sm:p-9 lg:flex-row lg:gap-11 lg:px-9 lg:pt-14 lg:pb-9">
          {/* Left Column: Image */}
          <div className="relative h-72 w-full flex-1 overflow-hidden rounded-[20px] shadow-sm sm:h-80 lg:h-[280px]">
            <Image
              src="/images/report-an-issue/Accessible vehicle with ramp.png"
              alt="Accessible vehicle with ramp illustration"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 520px"
            />
          </div>

          {/* Right Column: Information & 4 Pills */}
          <div className="flex w-full flex-1 flex-col items-start gap-5">
            {/* Subtitle */}
            <div className="pb-0.5">
              <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-tight text-zinc-500">
                A FIRST-CLASS ISSUE TYPE
              </span>
            </div>

            {/* Title & Copy */}
            <div className="flex flex-col items-start gap-3">
              <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-10 text-zinc-900 sm:text-4xl">
                Accessibility issue flow
              </h2>
              <p className="font-['Inter'] text-sm font-normal leading-6 text-zinc-600">
                Accessibility reports aren&apos;t filed under a generic &quot;Other&quot; category — they capture the functional barrier, the unmet assistance or capability, a communication need, or a pickup/waiting constraint tied to your trip.
              </p>
              <p className="font-['Inter'] text-sm font-normal leading-6 text-zinc-600">
                No diagnosis, disability certificates or unnecessary medical information is required by default. The reporting flow itself is built to meet WCAG 2.2 AA.
              </p>
            </div>

            {/* 4 Light Emerald/Blue Pills */}
            <div className="flex flex-wrap gap-2.5 pt-1">
              {ACCESSIBILITY_PILLS.map((pill) => (
                <button
                  key={pill}
                  type="button"
                  onClick={handlePillClick}
                  className="rounded-full bg-emerald-50 px-3.5 py-1.5 font-['Inter'] text-xs font-semibold leading-5 text-blue-600 transition hover:bg-emerald-100/80 cursor-pointer"
                >
                  {pill}
                </button>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
