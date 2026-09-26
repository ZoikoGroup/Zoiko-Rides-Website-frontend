"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function HeroSection() {
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");

  return (
    <section className="relative min-h-[580px] overflow-hidden bg-brand-navy py-16 lg:py-20">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/zoiko-rides-vehicels/section-1bg.png"
          alt="Vehicle requirements background"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/95 via-zinc-950/85 to-zinc-900/60 lg:via-zinc-950/75" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column */}
          <ScrollReveal className="lg:col-span-7">
            <div className="max-w-xl">
              <h1 className="text-4xl font-bold font-['Inter'] tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[52px]">
                See which vehicles can<br className="hidden sm:inline" /> qualify.
              </h1>
              <p className="mt-5 text-base font-normal font-sans leading-8 text-white/90 sm:text-lg">
                Vehicle requirements depend on where you drive, the ride products available in
                your market, and registration, insurance, inspection, condition, and capability
                rules that apply locally.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#check-requirements"
                  className="rounded-2xl bg-brand-blue px-8 py-3.5 text-base font-bold font-sans text-white shadow-[0px_12px_24px_0px_rgba(36,93,255,0.15)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-600 hover:shadow-xl"
                >
                  Check Vehicle Requirements
                </a>
                <Link
                  href="/start-driving"
                  className="rounded-2xl border-2 border-brand-blue bg-white px-8 py-3.5 text-base font-bold font-sans text-brand-blue transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50"
                >
                  Start Driving
                </Link>
              </div>

              <div className="mt-5">
                <Link
                  href="/driver-resources-account"
                  className="text-sm font-medium font-sans text-white transition-colors hover:text-white/90 hover:underline"
                >
                  Already started your application? Driver Sign In →
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Check Requirements Card */}
          <ScrollReveal delay={0.15} className="lg:col-span-5 flex justify-center lg:justify-end">
            <div
              id="check-requirements"
              className="w-full max-w-[500px] rounded-3xl bg-white p-7 sm:p-8 shadow-[0px_12px_24px_0px_rgba(0,0,0,0.08)] outline outline-1 outline-offset-[-1px] outline-zinc-200"
            >
              <div>
                <h2 className="text-xl font-semibold text-zinc-900">Check Requirements</h2>
                <p className="mt-1 text-sm text-zinc-500">
                  Vehicle eligibility varies by location
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const target = document.getElementById("vehicle-glance");
                  target?.scrollIntoView({ behavior: "smooth" });
                }}
                className="mt-6 space-y-4"
              >
                <div>
                  <label
                    htmlFor="country-input"
                    className="block text-xs font-semibold text-zinc-900"
                  >
                    Country
                  </label>
                  <div className="mt-2">
                    <input
                      id="country-input"
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="Select country"
                      className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-800 placeholder:text-zinc-400 transition-colors focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="city-input"
                    className="block text-xs font-semibold text-zinc-900"
                  >
                    City
                  </label>
                  <div className="mt-2">
                    <input
                      id="city-input"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Select city"
                      className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-800 placeholder:text-zinc-400 transition-colors focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue"
                    />
                  </div>
                </div>

                <div className="border-t border-b border-zinc-200 py-3">
                  <p className="text-xs text-zinc-500">
                    Requirements vary by market.
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-brand-blue py-3.5 text-center text-sm font-bold text-white shadow-[0px_4px_12px_0px_rgba(36,93,255,0.25)] transition-all hover:bg-blue-600 active:scale-[0.99]"
                >
                  Check Requirements
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
