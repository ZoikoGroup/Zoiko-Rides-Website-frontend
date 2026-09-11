"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const CAPABILITIES = [
  "Driver registries and verification status",
  "Vehicle registries and condition audits",
  "Document expiry and eligibility tracking",
  "Capability-specific assignments",
];

export function PeopleAndVehiclesSection() {
  return (
    <section className="bg-white py-16 sm:py-20 overflow-hidden border-t border-[#F1F5F9]">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="mx-auto max-w-[1160px] flex flex-col justify-start items-start gap-10">
          <ScrollReveal>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#0F172A] leading-tight">
              People and vehicles
            </h2>
          </ScrollReveal>

          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-6 flex flex-col justify-start items-start gap-6">
              <ScrollReveal>
                <p className="text-base sm:text-lg font-normal text-[#64748B] font-sans leading-relaxed">
                  Fleet operators maintain driver and vehicle registries with verification status,
                  document expiry tracking, and capability tags. Assignments respect document validity
                  and capability requirements.
                </p>

                <ul className="mt-6 flex flex-col gap-3.5">
                  {CAPABILITIES.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm sm:text-base font-normal text-[#64748B] font-sans">
                      <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#245DFF]">
                        <Check className="h-3.5 w-3.5" />
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </ScrollReveal>
            </div>

            {/* Right Image Column */}
            <div className="lg:col-span-6 flex justify-center">
              <ScrollReveal delay={0.15} className="w-full">
                <div className="relative aspect-[588/320] w-full rounded-3xl overflow-hidden shadow-sm border border-[#E2E8F0]">
                  <Image
                    src="/images/fleet-operators/Background.png"
                    alt="Driver verification and registry management"
                    fill
                    className="object-cover"
                  />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
