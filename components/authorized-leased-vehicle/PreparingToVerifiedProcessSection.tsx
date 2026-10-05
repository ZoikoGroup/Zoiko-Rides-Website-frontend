"use client";

import React from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const PROCESS_STEPS = [
  {
    step: "1",
    title: "Prepare",
    description: "Gather the documents on your checklist. Nothing is submitted yet.",
  },
  {
    step: "2",
    title: "Start your application",
    description: "Begin driver onboarding when you’re ready.",
  },
  {
    step: "3",
    title: "Add your vehicle",
    description: "Submit vehicle details and evidence in onboarding.",
  },
  {
    step: "4",
    title: "Verification",
    description: "We check your vehicle against your market’s rules and let you know the outcome.",
  },
];

export function PreparingToVerifiedProcessSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20 border-b border-neutral-100">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col items-center gap-12 sm:gap-16">
        <ScrollReveal className="text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold font-heading text-[#12131C] leading-tight">
            From preparing to verified
          </h2>
        </ScrollReveal>

        {/* 4-Step Process Grid */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connector Line on Desktop */}
          <div className="hidden lg:block absolute top-5 left-[12%] right-[12%] h-0.5 bg-neutral-200 z-0" />

          {PROCESS_STEPS.map((item, index) => (
            <ScrollReveal
              key={item.step}
              delay={index * 0.1}
              className="relative z-10 flex flex-col items-center text-center gap-3"
            >
              <div
                className="w-11 h-11 rounded-full flex bg-blue-50 text-[#2457FF] border-blue-200 items-center justify-center font-semibold font-heading text-base shadow-sm border "
                 
              >
                {item.step}
              </div>

              <h3 className="text-lg font-semibold font-heading text-[#12131C] leading-snug">
                {item.title}
              </h3>

              <p className="text-sm font-normal font-sans text-neutral-600 leading-relaxed max-w-[220px]">
                {item.description}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
