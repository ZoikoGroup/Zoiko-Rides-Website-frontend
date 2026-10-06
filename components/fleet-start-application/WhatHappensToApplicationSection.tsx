"use client";

import React from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const STAGES = [
  {
    step: 1,
    title: "Qualification",
    description: "We review your application and operating context.",
  },
  {
    step: 2,
    title: "Evidence and requirements",
    description: "We ask for any documents your market requires.",
  },
  {
    step: 3,
    title: "Commercial and regulatory",
    description: "Agreements and roles are set up with you.",
  },
  {
    step: 4,
    title: "Technical path",
    description: "We confirm your API, connector or managed setup.",
  },
  {
    step: 5,
    title: "Driver & vehicle preparation",
    description: "Drivers and vehicles go through their own checks.",
  },
  {
    step: 6,
    title: "Testing and certification",
    description: "We test the setup before anything goes live.",
  },
  {
    step: 7,
    title: "Activation",
    description: "Only after every applicable check is complete.",
  },
];

export function WhatHappensToApplicationSection() {
  return (
    <section id="what-happens-to-your-application" className="bg-[#0B1527] py-20 lg:py-24 text-white border-t border-slate-800">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="flex flex-col items-center">
          {/* Header */}
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl font-semibold font-heading text-white leading-10">
              What happens to your application
            </h2>
            <p className="mt-4 text-base text-[#94A3B8] font-normal leading-relaxed">
              Stages apply as relevant to your market and operating model. We’ll contact you through the approved process at each step.
            </p>
          </ScrollReveal>

          {/* 7 Horizontal Stages */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6 lg:gap-4">
            {STAGES.map((stage, idx) => (
              <ScrollReveal key={stage.step} delay={idx * 0.05} className="h-full">
                <div className="flex flex-col items-start h-full">
                  {/* Number Badge */}
                  <div className="h-10 w-10 shrink-0 rounded-2xl border border-blue-500/30 bg-[#0B1527] flex items-center justify-center text-blue-400 text-base font-semibold font-heading shadow-xs">
                    {stage.step}
                  </div>

                  {/* Title */}
                  <h3 className="text-white font-semibold font-heading text-base mt-4 leading-snug">
                    {stage.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[#94A3B8] text-sm font-normal mt-2 leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
