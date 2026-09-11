"use client";

import Image from "next/image";
import { Check, Dot } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const CAPACITIES = [
  "Shift roster and availability management",
  "Zone and time-based capacity commitments",
  "Schedule exception handling",
  "Job offer inbox and assignment visibility",
];

export function ShiftsCapacityJobsSection() {
  return (
    <section className="bg-white py-16 sm:py-20 overflow-hidden border-t border-[#F1F5F9]">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="mx-auto max-w-[1160px] flex flex-col justify-start items-start gap-10">
          <ScrollReveal>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#0F172A] leading-tight">
              Shifts, capacity and jobs
            </h2>
          </ScrollReveal>

          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-6 flex flex-col justify-start items-start gap-6">
              <ScrollReveal>
                <p className="text-base sm:text-lg font-normal text-[#64748B] font-sans leading-relaxed">
                  Fleet operators define shift roster, capacity commitments by zone and time, and
                  schedule exceptions. Job offers appear in fleet operator inbox with accept/decline
                  and visibility into assignments.
                </p>

                <ul className="mt-6 flex flex-col gap-3.5">
                  {CAPACITIES.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm sm:text-base font-normal text-[#64748B] font-sans">
                      <div className="flex h-5 w-5 shrink-0 items-center justify-center  text-[#C0D6E4">
                        <Dot className="h-5 w-5" />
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
                    src="/images/fleet-operators/Background (2).png"
                    alt="Fleet shifts, vans and urban capacity"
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
