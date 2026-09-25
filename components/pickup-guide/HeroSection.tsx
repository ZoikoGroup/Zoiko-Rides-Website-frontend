"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function HeroSection() {
  const [selectedAirport, setSelectedAirport] = useState("");
  const [tripDirection, setTripDirection] = useState("");

  return (
    <section className="relative overflow-hidden bg-[#0C1424] py-16 lg:py-24 text-white">
      {/* Background Graphic */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <Image
          src="/images/pickup-guide/Gradient.png"
          alt="Pickup guide background"
          fill
          priority
          className="object-cover object-center"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column */}
          <ScrollReveal className="flex flex-col items-start gap-4 lg:col-span-7">
            <span className="font-heading text-xs font-semibold uppercase tracking-wider text-indigo-300">
              PICKUP GUIDE
            </span>

            <h1 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-[50px] lg:leading-[54px]">
              Find the right airport
              <br />
              pickup point.
            </h1>

            <p className="max-w-xl font-sans text-base leading-relaxed text-slate-300">
              Current, source-backed pickup guidance for your selected airport
              context. If you already have a booking, use your live ride details for
              driver, vehicle and pickup coordination.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-3">
              <Link
                href="#context-filter"
                className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 font-sans text-sm font-bold text-white transition hover:bg-blue-700"
              >
                Find pickup guidance
              </Link>
              <Link
                href="/airport-rides"
                className="inline-flex items-center justify-center rounded-full border border-white/40 px-6 py-3 font-sans text-sm font-bold text-white transition hover:bg-white/10"
              >
                Plan an airport ride
              </Link>
            </div>
          </ScrollReveal>

          {/* Right Column: Context Form Card */}
          <ScrollReveal
            delay={0.15}
            className="flex flex-col items-center justify-center lg:col-span-5"
          >
            <div className="w-full max-w-md rounded-2xl border border-slate-100 bg-white p-6 shadow-2xl sm:p-7">
              <h2 className="font-heading text-xs font-semibold text-slate-700">
                Where are you headed from?
              </h2>

              <div className="mt-4 flex flex-col gap-3.5">
                {/* Select Airport */}
                <div className="relative">
                  <select
                    value={selectedAirport}
                    onChange={(e) => setSelectedAirport(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 py-3 font-sans text-sm text-slate-700 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                  >
                    <option value="">Select airport</option>
                    <option value="LHR">London Heathrow (LHR)</option>
                    <option value="LGW">London Gatwick (LGW)</option>
                    <option value="MAN">Manchester Airport (MAN)</option>
                    <option value="BHX">Birmingham Airport (BHX)</option>
                    <option value="EDI">Edinburgh Airport (EDI)</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                </div>

                {/* Select Direction */}
                <div className="relative">
                  <select
                    value={tripDirection}
                    onChange={(e) => setTripDirection(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 py-3 font-sans text-sm text-slate-700 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                  >
                    <option value="">Arrival or departure</option>
                    <option value="arrival">Arrival (Pickup at airport)</option>
                    <option value="departure">Departure (Drop-off at airport)</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                </div>

                {/* Submit button */}
                <Link
                  href="#pickup-point"
                  className="mt-1 flex w-full items-center justify-center rounded-full bg-blue-600 py-3 text-center font-sans text-sm font-bold text-white transition hover:bg-blue-700"
                >
                  Check pickup guidance
                </Link>

                {/* Terminal helper link */}
                <Link
                  href="#context-filter"
                  className="pt-1 text-center font-sans text-xs font-bold text-blue-600 hover:underline"
                >
                  Not sure which terminal? →
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
