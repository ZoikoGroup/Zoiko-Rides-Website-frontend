"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const APPROACH_ROWS = [
  {
    title: "Digital accessibility",
    desc: "The app and website are designed with keyboard access, screen readers, and assistive technology in mind as part of our standard design system.",
  },
  {
    title: "Ride assistance",
    desc: "Accessibility needs are treated as something to match capability against — not a single yes/no flag on a ride.",
  },
  {
    title: "Inclusive interaction",
    desc: "We aim for plain language, predictable patterns, and multiple ways to complete a task wherever that's practical.",
  },
];

export function AccessibilityStatementApproachSection() {
  return (
    <section id="our-approach" className="w-full bg-stone-100 border-b border-stone-200 py-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="w-full max-w-[1160px] flex flex-col justify-start items-start gap-7">
          <ScrollReveal>
            <div className="w-full max-w-[760px] flex flex-col justify-start items-start gap-3">
              <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
                Our approach
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-tight sm:leading-10">
                How we approach accessibility
              </h2>
              <p className="text-sm font-normal leading-6 text-gray-600 font-['Inter'] max-w-3xl">
                We aim to design accessibility in from the start rather than patch it in afterward. This describes our design intent and current direction — not a certified outcome.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="w-full max-w-[760px]">
            <div className="bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-stone-200 overflow-hidden divide-y divide-stone-200 shadow-sm">
              {APPROACH_ROWS.map((row) => (
                <div
                  key={row.title}
                  className="px-4 py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-start gap-1 sm:gap-6"
                >
                  <div className="w-full sm:w-48 lg:w-52 shrink-0 text-xs font-semibold text-zinc-900 font-['Inter'] leading-5">
                    {row.title}
                  </div>
                  <div className="flex-1 text-sm font-normal text-gray-600 font-['Inter'] leading-5">
                    {row.desc}
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
