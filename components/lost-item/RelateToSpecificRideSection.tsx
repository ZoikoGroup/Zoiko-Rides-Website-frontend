"use client";

import { useState } from "react";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface RideOption {
  id: string;
  title: string;
  subtitle: string;
}

const rideOptions: RideOption[] = [
  {
    id: "ride-1",
    title: "Tue, 9 Sep · Downtown → Riverside",
    subtitle: "Most recent ride",
  },
  {
    id: "ride-2",
    title: "Fri, 5 Sep · Airport → Midtown",
    subtitle: "Receipt available",
  },
  {
    id: "ride-unknown",
    title: "Not sure which ride, or I wasn't the account holder",
    subtitle: "Continue without selecting a ride",
  },
];

export default function RelateToSpecificRideSection() {
  const [selectedRide, setSelectedRide] = useState<string>("ride-1");

  return (
    <section id="step-1" className="w-full scroll-mt-20 bg-white py-16 sm:py-20 lg:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center gap-8 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[700px] flex-col items-center gap-3 text-center">
          <span className="font-['Inter'] text-xs font-semibold uppercase tracking-wide text-blue-600">
            Step 1
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl md:text-[40px]">
            Does this relate to a specific ride?
          </h2>
          <p className="max-w-[560px] font-['Inter'] text-base font-normal leading-relaxed text-gray-600">
            Choosing a recent ride helps us route your report — sign-in is only needed for this step.
          </p>
        </div>

        {/* Ride Selector Card */}
        <div className="w-full max-w-[600px] overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs">
          {rideOptions.map((option, idx) => {
            const isSelected = selectedRide === option.id;
            const isLast = idx === rideOptions.length - 1;

            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setSelectedRide(option.id)}
                className={`flex w-full items-center gap-4 px-6 py-4.5 text-left transition-colors duration-150 cursor-pointer ${
                  !isLast ? "border-b border-stone-200" : ""
                } ${isSelected ? "bg-blue-50/50" : "hover:bg-slate-50"}`}
              >
                {/* Radio Circle */}
                <div
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-all ${
                    isSelected
                      ? "border-blue-600 bg-white"
                      : "border-neutral-400 bg-white"
                  }`}
                >
                  {isSelected && (
                    <div className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                  )}
                </div>

                {/* Details */}
                <div className="flex flex-col">
                  <span className="font-['Inter'] text-sm font-semibold text-zinc-900">
                    {option.title}
                  </span>
                  <span className="font-['Inter'] text-xs font-normal text-gray-500">
                    {option.subtitle}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Fallback Support Note */}
        <div className="text-center font-['Inter'] text-sm font-normal text-zinc-900">
          <span>Can&apos;t find the right ride? </span>
          <Link
            href="/contact"
            className="font-semibold text-blue-800 transition-colors hover:underline"
          >
            Use the fallback support path
          </Link>
          <span> instead.</span>
        </div>
      </ScrollReveal>
    </section>
  );
}
