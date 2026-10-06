"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Lock, SlidersHorizontal, ChevronDown, ArrowRight, ShieldCheck, LockIcon } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const LOCKED_REQUIREMENTS = [
  "Seats for 4 people",
  "Room for 3 large bags and 2 carry-ons",
  "Step-free vehicle entry",
  "Drop-off at SFO Terminal 2",
];

export function MustHavesAndFlexibilitySection() {
  const [timeFlexibility, setTimeFlexibility] = useState("Up to 30 min either way");
  const [rideTypeFlexibility, setRideTypeFlexibility] = useState("Any ride type that fits");
  const [sortOrder, setSortOrder] = useState("Closest to my request");

  return (
    <section id="what-can-change" className="w-full bg-white py-16 sm:py-20 lg:py-24 border-b border-neutral-100 scroll-mt-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-32">
        <ScrollReveal className="flex flex-col items-start gap-4 max-w-[700px]">
          <h2 className="text-3xl sm:text-4xl font-semibold font-heading text-[#12131C] leading-tight tracking-tight">
            Set what must stay and what can <br className="hidden sm:inline" />
            change
          </h2>
          <p className="text-base font-normal font-sans text-neutral-600 leading-relaxed">
            Your must-haves always come first. We only widen the search on details you choose to flex.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-12 items-stretch">
          {/* Left Card: Must-have requirements (Dark) */}
          <ScrollReveal delay={0.1} className="h-full">
            <div className="h-full bg-[#0A1224] rounded-3xl overflow-hidden flex flex-col shadow-xl border border-slate-800">
              {/* Header Image */}
              <div className="relative h-48 sm:h-52 w-full overflow-hidden">
                <Image
                  src="/images/airport-alternatives/Rider stepping into a car holding her phone.png"
                  alt="Rider entering airport ride"
                  fill
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1224] via-transparent to-black/30" />
              </div>

              {/* Card Body */}
              <div className="p-7 sm:p-9 flex flex-col justify-between flex-1 gap-6">
                <div>
                  <div className="flex items-center gap-2.5 text-white">
                    <LockIcon className="w-5 h-5 text-blue-400" />
                    <h3 className="text-xl font-semibold font-heading text-white">
                      Must-have requirements
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm font-normal font-sans text-blue-200/80 mt-1.5">
                    These are never relaxed to show you more results.
                  </p>

                  {/* Locked List */}
                  <div className="divide-y divide-white/10 mt-6 border-y border-white/10">
                    {LOCKED_REQUIREMENTS.map((item) => (
                      <div
                        key={item}
                        className="py-3.5 flex items-center justify-between text-sm sm:text-base text-neutral-200"
                      >
                        <span>{item}</span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-300 px-2.5 py-1 rounded-full border border-white/10">
                          Locked
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Link
                    href="/airport-rides"
                    className="text-sm font-semibold font-sans text-white hover:text-blue-300 underline underline-offset-4 transition-colors"
                  >
                    Edit trip details
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Card: What can change? (Light form card) */}
          <ScrollReveal delay={0.2} className="h-full">
            <div className="h-full bg-white rounded-3xl p-7 sm:p-9 border border-neutral-200/90 shadow-sm flex flex-col justify-between gap-8">
              <div>
                <div className="flex items-center gap-2.5 text-neutral-900">
                  <SlidersHorizontal className="w-5 h-5 text-[#2457FF]" />
                  <h3 className="text-xl font-semibold font-heading text-neutral-900">
                    What can change?
                  </h3>
                </div>
                <p className="text-xs sm:text-sm font-normal font-sans text-neutral-500 mt-1.5">
                  Changing any of these runs a fresh check.
                </p>

                {/* Form Controls */}
                <div className="flex flex-col gap-5 mt-6">
                  {/* Field 1: Pickup time flexibility */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold font-sans text-neutral-900">
                      Pickup time flexibility
                    </label>
                    <div className="relative">
                      <select
                        value={timeFlexibility}
                        onChange={(e) => setTimeFlexibility(e.target.value)}
                        className="w-full h-12 px-4 pr-10 bg-white border border-neutral-200 rounded-xl text-neutral-900 text-sm font-medium font-sans appearance-none focus:outline-none focus:border-[#2457FF] focus:ring-1 focus:ring-[#2457FF] transition-all cursor-pointer"
                      >
                        <option>Up to 15 min either way</option>
                        <option>Up to 30 min either way</option>
                        <option>Up to 60 min either way</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-neutral-500 absolute right-3.5 top-4 pointer-events-none" />
                    </div>
                    <span className="text-xs text-neutral-400 font-sans">
                      Available windows vary by airport.
                    </span>
                  </div>

                  {/* Field 2: Ride type */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold font-sans text-neutral-900">
                      Ride type
                    </label>
                    <div className="relative">
                      <select
                        value={rideTypeFlexibility}
                        onChange={(e) => setRideTypeFlexibility(e.target.value)}
                        className="w-full h-12 px-4 pr-10 bg-white border border-neutral-200 rounded-xl text-neutral-900 text-sm font-medium font-sans appearance-none focus:outline-none focus:border-[#2457FF] focus:ring-1 focus:ring-[#2457FF] transition-all cursor-pointer"
                      >
                        <option>Any ride type that fits</option>
                        <option>XL only</option>
                        <option>Premium XL or above</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-neutral-500 absolute right-3.5 top-4 pointer-events-none" />
                    </div>
                  </div>

                  {/* Field 3: Show first */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold font-sans text-neutral-900">
                      Show first
                    </label>
                    <div className="relative">
                      <select
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value)}
                        className="w-full h-12 px-4 pr-10 bg-white border border-neutral-200 rounded-xl text-neutral-900 text-sm font-medium font-sans appearance-none focus:outline-none focus:border-[#2457FF] focus:ring-1 focus:ring-[#2457FF] transition-all cursor-pointer"
                      >
                        <option>Closest to my request</option>
                        <option>Lowest price estimate</option>
                        <option>Earliest pickup</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-neutral-500 absolute right-3.5 top-4 pointer-events-none" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button & Note */}
              <div className="pt-4 border-t border-neutral-100 flex items-center justify-between flex-wrap gap-3">
                <Link
                  href="#options-match"
                  className="h-12 px-7 bg-[#2457FF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-full text-base font-semibold font-sans inline-flex items-center justify-center gap-2 transition-all duration-200 shadow-md shadow-blue-600/20"
                >
                  Find alternatives
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <span className="text-xs font-normal font-sans text-neutral-400">
                  Nothing is booked.
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
