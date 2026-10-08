"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function ComparisonVsDiscoverySection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-8">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col gap-2">
          <div className="text-zinc-500 text-xs font-semibold font-heading tracking-tight uppercase">
            GOOD TO KNOW
          </div>
          <h2 className="text-zinc-900 text-3xl sm:text-4xl font-bold font-heading leading-tight">
            Comparison vs. discovery — not the same thing
          </h2>
        </ScrollReveal>

        {/* 2 Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card 1: Trip-specific comparison */}
          <ScrollReveal delay={0.05} className="h-full">
            <div className="h-full p-6 sm:p-8 rounded-[20px] outline outline-1 outline-offset-[-1px] outline-stone-200 bg-white flex flex-col justify-between items-start gap-6 shadow-xs">
              <div className="flex flex-col gap-2.5">
                <h3 className="text-zinc-900 text-base sm:text-lg font-bold font-heading">
                  This is trip-specific comparison
                </h3>
                <p className="text-zinc-600 text-sm font-normal font-sans leading-relaxed">
                  What you see above reflects your exact pickup, destination and timing — a market
                  product existing doesn&apos;t mean it&apos;s eligible for this trip.
                </p>
              </div>

              <Link
                href="/ride/options"
                className="px-6 py-3.5 rounded-full outline outline-1 outline-offset-[-1px] outline-zinc-900 text-zinc-900 text-base font-bold font-sans hover:bg-zinc-50 transition-colors inline-flex items-center"
              >
                Browse ride options (general)
              </Link>
            </div>
          </ScrollReveal>

          {/* Card 2: A quote isn't a booking */}
          <ScrollReveal delay={0.1} className="h-full">
            <div className="h-full p-6 sm:p-8 rounded-[20px] outline outline-1 outline-offset-[-1px] outline-stone-200 bg-white flex flex-col justify-between items-start gap-6 shadow-xs">
              <div className="flex flex-col gap-2.5">
                <h3 className="text-zinc-900 text-base sm:text-lg font-bold font-heading">
                  A quote isn&apos;t a booking
                </h3>
                <p className="text-zinc-600 text-sm font-normal font-sans leading-relaxed">
                  Selecting an option here references a current quote — your ride is only booked after
                  you continue and confirm.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/schedule-a-ride"
                  className="px-6 py-3.5 rounded-full outline outline-1 outline-offset-[-1px] outline-zinc-900 text-zinc-900 text-base font-bold font-sans hover:bg-zinc-50 transition-colors inline-flex items-center"
                >
                  Schedule a ride
                </Link>
                <Link
                  href="/airport-rides"
                  className="px-6 py-3.5 rounded-full outline outline-1 outline-offset-[-1px] outline-zinc-900 text-zinc-900 text-base font-bold font-sans hover:bg-zinc-50 transition-colors inline-flex items-center"
                >
                  Airport rides
                </Link>
                <Link
                  href="/locations"
                  className="px-6 py-3.5 rounded-full outline outline-1 outline-offset-[-1px] outline-zinc-900 text-zinc-900 text-base font-bold font-sans hover:bg-zinc-50 transition-colors inline-flex items-center"
                >
                  Locations
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
