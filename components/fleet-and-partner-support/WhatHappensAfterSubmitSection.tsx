"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const STEPS = [
  {
    step: "1",
    title: "You select a topic",
    description: "Choose the category that best describes your issue or question.",
    col: 1,
  },
  {
    step: "2",
    title: "Secure authentication",
    description:
      "For operational issues, we may securely verify your identity and organization to protect sensitive information.",
    col: 2,
  },
  {
    step: "3",
    title: "Context attachment",
    description:
      "We attach only the minimum information needed for your specific issue type. Your case purpose limits what data your support team can access.",
    col: 1,
  },
  {
    step: "4",
    title: "Routing to owning team",
    description:
      "Your request is routed to the team responsible for that operational domain Operations, Finance, Quality, Safety, or Compliance.",
    col: 2,
  },
  {
    step: "5",
    title: "Authoritative resolution",
    description:
      "The owning team investigates, consults any needed evidence, and takes authoritative action. You receive updates and outcomes through your case record.",
    col: 1,
  },
];

export function WhatHappensAfterSubmitSection() {
  return (
    <section className="bg-white py-16 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-12 sm:gap-16">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col items-center text-center gap-3">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-zinc-900 leading-tight">
            What happens after you submit
          </h2>
          <p className="text-slate-600 text-base sm:text-lg font-normal font-sans">
            A clear pathway from issue to resolution.
          </p>
        </ScrollReveal>

        {/* Content: 2-column steps grid on left, image on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: 2 Columns of Steps (Step 1,3,5 in col 1; Step 2,4 in col 2) */}
          <div className="lg:col-span-7 xl:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10 sm:gap-y-12">
            {/* Step 1 */}
            <ScrollReveal delay={0.04}>
              <div className="flex items-start gap-4">
                <div className="size-10 sm:size-11 bg-blue-600 rounded-full flex items-center justify-center text-white text-base sm:text-lg font-bold font-sans shrink-0 shadow-sm">
                  1
                </div>
                <div className="flex flex-col gap-1.5 pt-0.5">
                  <h3 className="text-zinc-900 text-base sm:text-lg font-bold font-heading">
                    {STEPS[0].title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm font-normal font-sans leading-relaxed">
                    {STEPS[0].description}
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Step 2 */}
            <ScrollReveal delay={0.08}>
              <div className="flex items-start gap-4">
                <div className="size-10 sm:size-11 bg-blue-600 rounded-full flex items-center justify-center text-white text-base sm:text-lg font-bold font-sans shrink-0 shadow-sm">
                  2
                </div>
                <div className="flex flex-col gap-1.5 pt-0.5">
                  <h3 className="text-zinc-900 text-base sm:text-lg font-bold font-heading">
                    {STEPS[1].title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm font-normal font-sans leading-relaxed">
                    {STEPS[1].description}
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Step 3 */}
            <ScrollReveal delay={0.12}>
              <div className="flex items-start gap-4">
                <div className="size-10 sm:size-11 bg-blue-600 rounded-full flex items-center justify-center text-white text-base sm:text-lg font-bold font-sans shrink-0 shadow-sm">
                  3
                </div>
                <div className="flex flex-col gap-1.5 pt-0.5">
                  <h3 className="text-zinc-900 text-base sm:text-lg font-bold font-heading">
                    {STEPS[2].title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm font-normal font-sans leading-relaxed">
                    {STEPS[2].description}
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Step 4 */}
            <ScrollReveal delay={0.16}>
              <div className="flex items-start gap-4">
                <div className="size-10 sm:size-11 bg-blue-600 rounded-full flex items-center justify-center text-white text-base sm:text-lg font-bold font-sans shrink-0 shadow-sm">
                  4
                </div>
                <div className="flex flex-col gap-1.5 pt-0.5">
                  <h3 className="text-zinc-900 text-base sm:text-lg font-bold font-heading">
                    {STEPS[3].title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm font-normal font-sans leading-relaxed">
                    {STEPS[3].description}
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Step 5 */}
            <ScrollReveal delay={0.2}>
              <div className="flex items-start gap-4">
                <div className="size-10 sm:size-11 bg-blue-600 rounded-full flex items-center justify-center text-white text-base sm:text-lg font-bold font-sans shrink-0 shadow-sm">
                  5
                </div>
                <div className="flex flex-col gap-1.5 pt-0.5">
                  <h3 className="text-zinc-900 text-base sm:text-lg font-bold font-heading">
                    {STEPS[4].title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm font-normal font-sans leading-relaxed">
                    {STEPS[4].description}
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Empty placeholder for visual balance in grid */}
            <div className="hidden sm:block" />
          </div>

          {/* Right: Support Operations Team Photo */}
          <ScrollReveal delay={0.15} className="lg:col-span-5 xl:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[480px] aspect-[469/356] rounded-[32px] overflow-hidden ">
              <Image
                src="/images/fleet-and-partner-support/Overlay+Shadow (1).png"
                alt="Zoiko Rides Support Operations Team"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 480px"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
