"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const comparisonRows = [
  {
    capability: "Scheduled timing",
    airportTravel: "✓ Required",
    airportHighlight: true,
    generalTravel: "Optional",
  },
  {
    capability: "Capacity assurance",
    airportTravel: "✓ Evaluated",
    airportHighlight: true,
    generalTravel: "Not evaluated",
  },
  {
    capability: "Consented flight context",
    airportTravel: "✓ Where linked",
    airportHighlight: true,
    generalTravel: "Not applicable",
  },
  {
    capability: "Airport pickup instructions",
    airportTravel: "✓ Source-backed",
    airportHighlight: true,
    generalTravel: "Not applicable",
  },
  {
    capability: "Disruption recovery path",
    airportTravel: "✓ Dedicated",
    airportHighlight: true,
    generalTravel: "Standard support",
  },
];

export default function WhatsCoveredSection() {
  return (
    <section id="whats-covered" className="w-full bg-white py-16 sm:py-20 md:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center gap-14 px-6 sm:px-10 lg:px-16">
        {/* Top Split: Text on Left, Image on Right */}
        <div className="flex w-full flex-col items-center justify-between gap-10 lg:flex-row lg:gap-14">
          <div className="flex flex-1 flex-col items-start gap-4">
            <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-blue-600">
              WHAT&apos;S COVERED
            </span>

            <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
              Planned Airport Travel for Employees &amp; Guests
            </h2>

            <p className="max-w-[560px] font-sans text-base font-normal leading-relaxed text-slate-600 sm:text-lg">
              Airport Travel extends your Business travel policy to arrivals and
              departures where supported — distinct from generic Employee and
              Guest travel in what it assures.
            </p>
          </div>

          <div className="relative h-72 w-full max-w-[500px] flex-1 overflow-hidden rounded-2xl shadow-md sm:h-84 lg:h-96">
            <Image
              src="/images/business-airport-travel/Business traveler at airport with luggage.png"
              alt="Business traveler at airport with luggage"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 500px"
            />
          </div>
        </div>

        {/* Bottom: Comparison Matrix Table */}
        <div className="w-full max-w-[880px] overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-sm">
          {/* Table Header */}
          <div className="grid grid-cols-12 bg-gray-50 border-b border-slate-200 px-6 py-4 font-['Space_Grotesk'] text-xs font-semibold text-slate-500">
            <div className="col-span-5 sm:col-span-6">Capability</div>
            <div className="col-span-4 sm:col-span-3 text-left">Airport travel</div>
            <div className="col-span-3 sm:col-span-3 text-left">General travel</div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-gray-100">
            {comparisonRows.map((row, index) => (
              <div
                key={index}
                className="grid grid-cols-12 items-center px-6 py-4 transition-colors hover:bg-slate-50/70 font-sans text-sm"
              >
                <div className="col-span-5 sm:col-span-6 font-medium text-gray-900">
                  {row.capability}
                </div>
                <div className="col-span-4 sm:col-span-3 font-medium text-emerald-600">
                  {row.airportTravel}
                </div>
                <div className="col-span-3 sm:col-span-3 text-slate-500">
                  {row.generalTravel}
                </div>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
