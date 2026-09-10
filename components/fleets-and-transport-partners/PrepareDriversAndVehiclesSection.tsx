"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const READINESS_CARDS = [
  {
    title: "Driver Readiness",
    description: "Identity verification, licence validation, and background review",
  },
  {
    title: "Vehicle Readiness",
    description: "Registration, insurance, safety inspection, and documentation",
  },
  {
    title: "Accessibility Capabilities",
    description: "Special equipment and accessibility feature certification",
  },
  {
    title: "Assignment & Eligibility",
    description: "Capability matching and service type assignment",
  },
];

export function PrepareDriversAndVehiclesSection() {
  return (
    <section className="bg-zinc-50/70 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Details */}
          <ScrollReveal className="lg:col-span-7">
            <div>
              <h2 className="text-3xl font-bold text-zinc-900 sm:text-4xl">
                Prepare drivers and vehicles for partnership
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-600">
                Every driver and vehicle must meet Zoiko standards before participating in the
                network. Preparation includes verification, compliance review, and capability
                confirmation.
              </p>

              <div className="mt-8 space-y-4">
                {READINESS_CARDS.map((card) => (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-all hover:shadow-md"
                  >
                    <h3 className="text-base font-semibold text-zinc-900">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-600">
                      {card.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Disclaimer */}
              <div className="mt-6 rounded-xl border border-blue-200 bg-zinc-100 p-4">
                <p className="text-xs text-brand-blue leading-relaxed">
                  Driver eligibility and vehicle eligibility remain market-specific. Requirements
                  vary by location and service type.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Image */}
          <ScrollReveal delay={0.15} className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[550px] overflow-hidden rounded-[20px] bg-zinc-100 shadow-md">
              <Image
                src="/images/fleets-and-transport-partners/Background (1).png"
                alt="Prepare drivers and vehicles"
                width={550}
                height={400}
                className="h-[360px] w-full rounded-[20px] object-cover sm:h-[400px]"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
