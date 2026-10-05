"use client";

import React from "react";
import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const CAPABILITY_ITEMS = [
  {
    title: "Wheelchair and accessibility features",
    description: "Recorded by feature and may need to be verified",
  },
  {
    title: "Passenger capacity",
    description: "Some ride types need a minimum number of seats",
  },
  {
    title: "Luggage and airport trips",
    description: "Only where an airport ride type is offered",
  },
  {
    title: "Child seats and special equipment",
    description: "Only where your market supports it",
  },
  {
    title: "Vehicle class and body type",
    description: "Based on each ride type’s own rules",
  },
];

export function ControlVsCapabilityDarkSection() {
  return (
    <section className="w-full bg-[#12131C] py-20 lg:py-24 text-white">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Heading, Subtitle & 5 Capability Checks */}
          <ScrollReveal className="lg:col-span-6 xl:col-span-7 flex flex-col gap-6">
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-semibold font-heading text-white leading-tight">
                Who controls the vehicle and <br />
                what it can do are separate <br />
                checks
              </h2>
              <p className="text-base font-normal font-sans text-neutral-300 leading-relaxed max-w-xl">
                An authorized or leased vehicle isn’t automatically suitable for every ride type. Its features are checked on their own.
              </p>
            </div>

            <div className="pt-4 flex flex-col divide-y divide-white/10">
              {CAPABILITY_ITEMS.map((item) => (
                <div key={item.title} className="py-3.5 flex flex-col gap-1">
                  <h3 className="text-base font-bold font-sans text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm font-normal font-sans text-neutral-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Right Column: Visual */}
          <ScrollReveal delay={0.15} className="lg:col-span-6 xl:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[550px] h-[380px] sm:h-[440px] lg:h-[480px] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
              <Image
                src="/images/authorized-leased-vehicle/Rider getting into a car.png"
                alt="Rider entering an authorized vehicle"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 550px"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
