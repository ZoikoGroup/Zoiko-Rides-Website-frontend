"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const nextSteps = [
  {
    step: "01",
    title: "Your report enters our support queue",
    description: "It's reviewed alongside the trip context you provided, if any.",
  },
  {
    step: "02",
    title: "We may follow up for more detail",
    description:
      "Only through approved, in-app or masked contact methods — never by exposing driver or rider personal info.",
  },
  {
    step: "03",
    title: "Outcomes vary by situation",
    description:
      "We can't promise a specific recovery, return time, or fee — those depend on what's actually possible for your case.",
  },
];

export default function WhatHappensNextSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center gap-10 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[700px] flex-col items-center gap-3 text-center">
          <span className="font-['Inter'] text-xs font-semibold uppercase tracking-wide text-blue-600">
            What happens next
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl md:text-[40px]">
            Here&apos;s what we can tell you
          </h2>
        </div>

        {/* 3 Step Timeline Container */}
        <div className="grid w-full grid-cols-1 divide-y divide-stone-200 overflow-hidden rounded-[20px] border border-stone-200 bg-white shadow-xs lg:grid-cols-3 lg:divide-y-0 lg:divide-x">
          {nextSteps.map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-4 p-6 sm:p-8 transition-colors hover:bg-slate-50/50"
            >
              <span className="font-['Space_Grotesk'] text-xs font-bold text-gray-400">
                {item.step}
              </span>

              <div className="flex flex-col gap-2">
                <h3 className="font-['Inter'] text-sm font-bold text-zinc-900 sm:text-base">
                  {item.title}
                </h3>
                <p className="font-['Inter'] text-sm font-normal leading-relaxed text-gray-600">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
