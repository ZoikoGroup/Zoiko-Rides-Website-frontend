"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function AirportTravelHeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0A1128] py-16 md:py-24">
      {/* Background Subtle Gradient & Glow */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0A1128] via-[#0D1836] to-[#0A1128] opacity-95" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-indigo-600/10 blur-3xl" />

      <ScrollReveal className="relative mx-auto flex w-full max-w-[1360px] flex-col items-center justify-between gap-12 px-6 sm:px-10 lg:flex-row lg:gap-14 lg:px-16">
        {/* Left Column: Heading & CTAs */}
        <div className="flex flex-1 flex-col items-start gap-5">
          <div className="inline-flex items-center">
            <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-indigo-300">
              BUSINESS · AIRPORT TRAVEL
            </span>
          </div>

          <h1 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl md:leading-[1.15]">
            Plan airport rides with
            <br />
            timing, traveler needs and
            <br />
            fulfillment risk in view
          </h1>

          <p className="max-w-[560px] font-sans text-base font-normal leading-relaxed text-[#A5B4CB] sm:text-lg">
            Set policy and payer context up front, optionally link consented flight information, and see current capacity assurance — not just a booking confirmation.
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-3.5">
            <Link
              href="#whats-covered"
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 font-sans text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0"
            >
              See how Airport travel works
            </Link>
            <Link
              href="/business-talk-to-sales"
              className="inline-flex items-center justify-center rounded-full border border-white/40 px-6 py-3 font-sans text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 active:translate-y-0"
            >
              Talk to sales
            </Link>
          </div>
        </div>

        {/* Right Column: 3-Step Summary Card */}
        <div className="w-full max-w-[500px] flex-1 rounded-2xl bg-white p-6 shadow-[0px_24px_60px_0px_rgba(0,0,0,0.35)] sm:p-8">
          <div className="flex flex-col divide-y divide-gray-100">
            {/* Step 1 */}
            <div className="flex items-start gap-4 pb-5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 font-sans text-xs font-bold text-blue-600">
                1
              </div>
              <div className="flex flex-col">
                <h3 className="font-['Space_Grotesk'] text-sm font-bold text-gray-900 sm:text-base">
                  Itinerary context
                </h3>
                <p className="mt-1 font-sans text-xs leading-relaxed text-slate-500 sm:text-sm">
                  Optional, consented — source and freshness shown when linked.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-start gap-4 py-5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 font-sans text-xs font-bold text-blue-600">
                2
              </div>
              <div className="flex flex-col">
                <h3 className="font-['Space_Grotesk'] text-sm font-bold text-gray-900 sm:text-base">
                  Scheduled assurance
                </h3>
                <p className="mt-1 font-sans text-xs leading-relaxed text-slate-500 sm:text-sm">
                  Capacity and timing risk evaluated ahead of pickup.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-start gap-4 pt-5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 font-sans text-xs font-bold text-blue-600">
                3
              </div>
              <div className="flex flex-col">
                <h3 className="font-['Space_Grotesk'] text-sm font-bold text-gray-900 sm:text-base">
                  Airport pickup &amp; assignment
                </h3>
                <p className="mt-1 font-sans text-xs leading-relaxed text-slate-500 sm:text-sm">
                  Current instructions, driver identity shown once assigned.
                </p>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
