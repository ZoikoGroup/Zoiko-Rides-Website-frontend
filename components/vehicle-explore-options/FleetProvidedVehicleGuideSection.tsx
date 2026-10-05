"use client";

import React from "react";
import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const STEPS = [
  {
    number: "1",
    title: "Find a participating fleet",
    description: "See fleets taking part in your market and how to contact them.",
  },
  {
    number: "2",
    title: "The fleet decides separately",
    description: "Each fleet reviews drivers in its own way. Your Zoiko driver checks still apply.",
  },
  {
    number: "3",
    title: "A vehicle is assigned later",
    description: "If you agree to work together, the fleet assigns a vehicle through its own process.",
  },
  {
    number: "4",
    title: "The vehicle is still checked",
    description: "Fleet vehicles must meet your market’s registration, insurance, inspection and capability rules.",
  },
];

export function FleetProvidedVehicleGuideSection() {
  return (
    <section className="w-full bg-[#F8F9FA] py-16 sm:py-20 border-b border-neutral-200">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Heading, Subtitle & Image */}
          <ScrollReveal className="lg:col-span-5 flex flex-col gap-6">
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl font-semibold font-heading text-[#12131C] leading-tight">
                How a fleet-provided <br />
                vehicle works
              </h2>
              <p className="text-base font-normal font-sans text-neutral-600 leading-relaxed">
                Where fleets take part in your market, you can get to know them before anything is agreed.
              </p>
            </div>

            <div className="relative w-full max-w-[440px] h-72 sm:h-96 rounded-3xl overflow-hidden shadow-md border border-neutral-200/80">
              <Image
                src="/images/vehicle-explore-options/Driver and passenger smiling inside a car.png"
                alt="Fleet vehicles ready for driver assignment"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 440px"
              />
            </div>
          </ScrollReveal>

          {/* Right Column: 4 Numbered Steps */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            {STEPS.map((step, index) => (
              <ScrollReveal
                key={step.number}
                delay={0.1 * (index + 1)}
                className="flex items-start gap-5"
              >
                <div className="w-9 h-9 rounded-full bg-[#12131C] text-white flex items-center justify-center shrink-0 font-bold font-heading text-sm shadow-sm">
                  {step.number}
                </div>
                <div className="flex flex-col gap-1 pt-0.5">
                  <h3 className="text-xl font-semibold font-heading text-[#12131C] leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-base font-normal font-sans text-neutral-600 leading-relaxed">
                    {step.description}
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
