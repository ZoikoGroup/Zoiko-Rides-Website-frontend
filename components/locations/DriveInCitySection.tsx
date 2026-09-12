"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const DRIVER_PERKS = [
  "Local Trips - Stay in your area",
  "Flexible Hours - Work when you want",
  "Weekly Payouts - Get paid fast",
  "City Support - Local 24/7 assistance",
];

export function DriveInCitySection() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
            {/* Left Column: Image */}
            <div className="lg:col-span-6">
              <div className="relative h-96 sm:h-[400px] w-full rounded-[20px] overflow-hidden">
                <Image
                  src="/images/locations/image.png"
                  alt="Drive with Zoiko"
                  fill
                  className="object-cover object-center rounded-[20px]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>

            {/* Right Column: Text & 4 Points */}
            <div className="lg:col-span-6 flex flex-col justify-start items-start gap-4">
              <h2 className="text-4xl font-bold tracking-tight text-[#0B1528] font-heading leading-[49.41px]">
                Drive with Zoiko where you live
              </h2>

              <p className="text-sm font-normal text-[#64748B] font-sans leading-6">
                Join thousands of drivers earning on their own terms in your city. Set your hours,
                <br className="hidden sm:inline" />
                choose your trips, and get paid weekly.
              </p>

              {/* 4 Points */}
              <div className="py-2 flex flex-col justify-start items-start gap-3 w-full">
                {DRIVER_PERKS.map((perk) => (
                  <div
                    key={perk}
                    className="w-full px-4 pt-2 pb-2.5 bg-[#F7F8F9] rounded-lg outline outline-1 outline-offset-[-1px] outline-[#E5E7EB] flex justify-start items-center gap-2"
                  >
                    <span className="text-[#10B981] text-xs font-bold font-sans leading-5 shrink-0">
                      ✓
                    </span>
                    <span className="text-[#0B1528] text-xs font-medium font-sans leading-5">
                      {perk}
                    </span>
                  </div>
                ))}
              </div>

              {/* Button */}
              <div className="pt-2">
                <Link
                  href="/start-driving"
                  className="px-8 py-3.5 bg-[#245DFF] hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-bold font-sans rounded-xl inline-flex justify-center items-center transition-colors shadow-xs"
                >
                  Start Driving in Your City
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
