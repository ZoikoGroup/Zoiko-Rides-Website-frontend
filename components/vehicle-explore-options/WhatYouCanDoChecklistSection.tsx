"use client";

import React from "react";
import { Check, Clock, Lock } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const CAN_DO_NOW = [
  "Create your driver account",
  "Pass driver background checks",
  "Complete driver requirements for your market",
  "Save your application and return any time",
];

const NEEDED_BEFORE_ACTIVATION = [
  "Vehicle details added to profile",
  "Vehicle documents checked",
  "Market vehicle inspection completed",
  "Vehicle approved on your account",
];

export function WhatYouCanDoChecklistSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20 border-b border-neutral-100">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col items-center gap-12">
        {/* Section Heading & Subtitle */}
        <ScrollReveal className="text-center max-w-[640px] space-y-3">
          <h2 className="text-3xl sm:text-4xl font-semibold font-heading text-[#12131C] leading-tight">
            What you can do now, and what <br />
            waits for a vehicle
          </h2>
          <p className="text-base sm:text-lg font-normal font-sans text-neutral-600 leading-relaxed">
            Your onboarding can start before a vehicle is attached to your account.
          </p>
        </ScrollReveal>

        {/* 2 Side-by-Side Cards */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Left Card: You can do now */}
          <ScrollReveal delay={0.1} className="flex">
            <div className="w-full p-8 sm:p-10 bg-[#E5F2E7] rounded-[24px] border border-neutral-200/80 flex flex-col gap-6 shadow-sm">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full  text-[#2457FF] flex items-center justify-center">
                  <Check className="w-4 h-4 stroke-[2.5]" />
                </div>
                <h3 className="text-xl font-semibold font-heading text-[#12131C]">
                  You can do now
                </h3>
              </div>

              <div className="flex flex-col gap-4">
                {CAN_DO_NOW.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    
                    <span className="text-base font-normal font-sans text-[#12131C] leading-snug">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Right Card: Needed before activation */}
          <ScrollReveal delay={0.2} className="flex">
            <div className="w-full p-8 sm:p-10 bg-[#12131C] text-white rounded-[24px] flex flex-col gap-6 shadow-xl">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-white/10 text-blue-400 flex items-center justify-center">
                  <Lock className="w-4 h-4 stroke-[2.5]" />
                </div>
                <h3 className="text-xl font-semibold font-heading text-white">
                  Needed before activation
                </h3>
              </div>

              <div className="flex flex-col gap-4">
                {NEEDED_BEFORE_ACTIVATION.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    
                    <span className="text-base font-normal font-sans text-neutral-200 leading-snug">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
