"use client";

import React from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const STEPS = [
  {
    step: "Step 1",
    stepColor: "text-orange-400",
    borderColor: "border-orange-500",
    title: "Choose an option",
    description:
      "We carry your trip details and must-haves forward, so there’s nothing to re-enter.",
  },
  {
    step: "Step 2",
    stepColor: "text-indigo-300",
    borderColor: "border-indigo-400",
    title: "Review a fresh quote",
    description:
      "See the current price and every difference from your original request.",
  },
  {
    step: "Step 3",
    stepColor: "text-indigo-300",
    borderColor: "border-indigo-400",
    title: "Confirm when you’re ready",
    description:
      "Nothing is charged until you confirm. Leave at any point and your original request stays as it was.",
  },
];

export function OptionControlFlowSection() {
  return (
    <section id="booking-steps" className="w-full bg-zinc-900 text-white py-16 sm:py-20 lg:py-24 scroll-mt-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-32">
        <ScrollReveal className="flex flex-col items-start gap-4 max-w-[680px]">
          <h2 className="text-3xl sm:text-4xl font-semibold font-heading text-white leading-tight tracking-tight">
            Choosing an option doesn’t book <br className="hidden sm:inline" />
            it
          </h2>
          <p className="text-base font-normal font-sans text-neutral-300 leading-relaxed">
            You stay in control at every step. Your booking only exists once you confirm it.
          </p>
        </ScrollReveal>

        {/* 3 Step Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 sm:pt-16">
          {STEPS.map((item, index) => (
            <ScrollReveal key={item.step} delay={index * 0.1} className="h-full">
              <div
                className={`pt-6 border-t-2 ${item.borderColor} flex flex-col gap-3 h-full`}
              >
                <span className={`text-sm font-semibold font-heading uppercase tracking-wider ${item.stepColor}`}>
                  {item.step}
                </span>
                <h3 className="text-xl font-semibold font-heading text-white">
                  {item.title}
                </h3>
                <p className="text-sm font-normal font-sans text-neutral-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
