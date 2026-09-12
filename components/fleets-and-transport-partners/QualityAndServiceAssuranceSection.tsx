"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const ASSURANCE_CARDS = [
  {
    title: "Reliability",
    description: "Driver and vehicle availability and operational consistency",
  },
  {
    title: "Safety",
    description: "Safety incident rates and passenger incident protocols",
  },
  {
    title: "Accessibility",
    description: "Accessibility capabilities and specialized service offerings",
  },
  {
    title: "Vehicle Quality",
    description: "Vehicle maintenance, cleanliness, and condition standards",
  },
  {
    title: "Integration Health",
    description: "API performance, data quality, and system reliability",
  },
  {
    title: "Financial Integrity",
    description: "Settlement accuracy and financial reconciliation",
  },
];

export function QualityAndServiceAssuranceSection() {
  return (
    <section className="bg-zinc-900 py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Image */}
          <ScrollReveal className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[550px] overflow-hidden rounded-[20px] bg-zinc-800 shadow-xl">
              <Image
                src="/images/fleets-and-transport-partners/Background (6).png"
                alt="Quality and service assurance"
                width={550}
                height={450}
                className="h-[380px] w-full rounded-[20px] object-cover sm:h-[450px]"
              />
            </div>
          </ScrollReveal>

          {/* Right Column: Content */}
          <ScrollReveal delay={0.15} className="lg:col-span-7">
            <div>
              <h2 className="text-3xl font-heading font-bold text-white sm:text-4xl">
                Quality &amp; Service Assurance
              </h2>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {ASSURANCE_CARDS.map((card) => (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-blue-500/20 bg-zinc-800/80 p-5 shadow-sm transition-colors hover:border-blue-500/40 hover:bg-zinc-800"
                  >
                    <h3 className="text-base font-semibold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                      {card.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Disclaimer */}
              <div className="mt-6 rounded-xl border border-blue-500/30 bg-sky-50/20 p-4">
                <p className="text-xs text-[FBFCFF] leading-relaxed">
                  Quality categories support review and improvement processes without exposing live
                  quality scores or individual thresholds.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
