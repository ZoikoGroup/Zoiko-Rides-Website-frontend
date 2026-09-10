"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const VERIFICATION_STEPS = [
  {
    title: "Identity Verification",
    description:
      "All drivers verify their identity and pass government background checks before joining Zoiko",
  },
  {
    title: "Driver License Check",
    description:
      "Valid driver's license verified and continuously monitored for safety and compliance",
  },
  {
    title: "Vehicle Inspection",
    description:
      "Every vehicle passes safety inspection and registration verification",
  },
  {
    title: "Ongoing Monitoring",
    description:
      "Continuous monitoring of driver ratings, trip history, and safety metrics",
  },
  {
    title: "Trip Review",
    description:
      "Every trip is reviewed, and patterns are monitored to ensure ongoing safety",
  },
];

export function HowWeVerifyDriversSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Banner Image */}
        <ScrollReveal>
          <div className="overflow-hidden rounded-[20px] bg-zinc-100 shadow-md">
            <Image
              src="/images/safety/Background (4).png"
              alt="How we verify drivers"
              width={1160}
              height={400}
              className="h-[320px] w-full rounded-[20px] object-cover sm:h-[400px]"
            />
          </div>
        </ScrollReveal>

        {/* Section Heading */}
        <ScrollReveal className="mt-16 text-center">
          <h2 className="text-3xl font-bold text-zinc-900 sm:text-4xl font-sans">
            How we verify drivers
          </h2>
        </ScrollReveal>

        {/* 5 Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {VERIFICATION_STEPS.map((step, idx) => (
            <ScrollReveal key={step.title} delay={idx * 0.06}>
              <div className="flex h-full flex-col justify-start rounded-[20px] border border-zinc-200 bg-white p-6 text-center shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-md">
                <h3 className="text-base font-semibold text-zinc-900 font-sans">
                  {step.title}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-zinc-600 font-sans">
                  {step.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
