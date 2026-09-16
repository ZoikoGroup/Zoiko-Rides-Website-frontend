"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const STEPS = [
  {
    icon: "/images/where-we-ride-coverage-area/coverage-area-icon.png",
    title: "Coverage Area",
    descriptionLines: [
      "A geographic zone where Zoiko Rides",
      "has established service. Being in a",
      "coverage area means you can request",
      "a ride, but not that a vehicle is",
      "immediately available.",
    ],
  },
  {
    icon: "/images/where-we-ride-coverage-area/live-availability-icon.png",
    title: "Live Availability",
    descriptionLines: [
      "Real-time supply of drivers and",
      "vehicles. Coverage alone doesn't",
      "guarantee a ride is available now.",
      "Prices and ETAs depend on current",
      "supply and demand.",
    ],
  },
  {
    icon: "/images/where-we-ride-coverage-area/booking-confirmation-icon.png",
    title: "Booking Confirmation",
    descriptionLines: [
      "Only when you receive a ride",
      "confirmation through the app or",
      "website has your ride been accepted.",
      "Always confirm fare and ETA before",
      "traveling.",
    ],
  },
];

export default function HowCoverageWorksSection() {
  return (
    <section className="w-full bg-white py-14 sm:py-16 lg:py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-[56px] sm:px-10 lg:px-[140px]">
        <div className="flex flex-col items-start gap-2 text-left lg:items-center lg:text-center">
          <h2 className="font-['Space_Grotesk'] text-[32px] font-bold leading-[51.2px] text-[#1a1d29] sm:text-4xl md:text-[40px] md:leading-[64px]">
            How coverage works
          </h2>
          <p className="max-w-[700px] font-['Inter'] text-base leading-[25.6px] text-[#666]">
            Understanding the difference between service availability and
            coverage areas.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {STEPS.map(({ icon, title, descriptionLines }) => (
            <div
              key={title}
              className="flex flex-col items-start gap-4 rounded-2xl border-2 border-[#d1d3d8] bg-white p-8"
            >
              <div className="relative hidden size-12 shrink-0 overflow-hidden rounded-lg lg:block">
                <Image
                  src={icon}
                  alt=""
                  fill
                  unoptimized
                  className="object-cover"
                  sizes="48px"
                />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-['Space_Grotesk'] text-lg font-bold leading-[28.8px] text-[#1a1d29]">
                  {title}
                </h3>
                <p className="font-['Inter'] text-base leading-[25.6px] text-[#666]">
                  {descriptionLines.map((line, idx) => (
                    <span key={idx}>
                      {line}
                      {idx < descriptionLines.length - 1 && (
                        <br className="hidden lg:inline" />
                      )}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
