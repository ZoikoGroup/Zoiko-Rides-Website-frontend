"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function DriverSafetyHeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-zinc-950 py-16 sm:py-20 lg:py-24">
      {/* Background Image & Gradient Overlays */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/driver-safety/Section - HERO.png"
          alt="Driver Safety"
          fill
          priority
          className="object-cover mix-blend-luminosity"
          sizes="100vw"
        />
        <div className="absolute inset-0 " />
      </div>

      
      <ScrollReveal className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-col items-center justify-between gap-12 px-6 sm:px-10 lg:flex-row lg:px-16">

        {/* Left Column */}
        <div className="flex w-full flex-1 flex-col items-start gap-6 max-w-[640px]">
          <span className="font-sans text-xs font-semibold uppercase tracking-wider text-indigo-300">
            Safety &amp; Accessibility · Driver Safety
          </span>

          <h1 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl md:leading-[58px]">
            Safety tools and clear process for drivers — before, during and after every trip.
          </h1>

          <p className="font-sans text-base font-normal leading-relaxed text-neutral-300 sm:text-lg">
            Live-trip safety controls, a priority safety trigger, protected incident evidence, and decisions that go through human review. Emergency procedures, identity checks and driver restrictions vary by market and policy.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="#driver-safety-journey"
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3.5 font-sans text-base font-semibold text-white shadow-lg shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0"
            >
              See the Driver safety journey
            </Link>

            <Link
              href="#urgent-safety-sos"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-sans text-base font-bold text-zinc-900 ring-2 ring-orange-500 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-neutral-100 active:translate-y-0"
            >
              <span className="size-2 rounded-sm bg-orange-500 animate-pulse" />
              <span>Driver Safety / SOS</span>
            </Link>
          </div>
        </div>

        {/* Right UI Mock Card */}
        <div className="w-full max-w-[500px] flex-shrink-0">
          <div className="relative rounded-[20px] border border-slate-800 bg-gray-900/95 p-5 sm:p-6 shadow-2xl backdrop-blur-md">
            <div className="space-y-3">
              {/* Row 1: Active Trip */}
              <div className="flex items-center justify-between rounded-xl border border-gray-800 bg-zinc-900/90 px-4 py-3.5">
                <span className="font-sans text-xs font-normal text-gray-400">Active trip</span>
                <span className="font-mono text-sm font-medium text-white">Riverside Mall → Downtown</span>
              </div>

              {/* Row 2: Trip State */}
              <div className="flex items-center justify-between rounded-xl border border-gray-800 bg-zinc-900/90 px-4 py-3.5">
                <span className="font-sans text-xs font-normal text-gray-400">Trip state</span>
                <span className="rounded-full bg-blue-600/20 px-3 py-1 font-sans text-xs font-semibold text-indigo-400">
                  En route
                </span>
              </div>

              {/* Row 3: Last Known Location */}
              <div className="flex items-center justify-between rounded-xl border border-gray-800 bg-zinc-900/90 px-4 py-3.5">
                <span className="font-sans text-xs font-normal text-gray-400">Last known location</span>
                <span className="font-mono text-sm font-medium text-white">Updated 4s ago</span>
              </div>

              {/* Row 4: Trigger Box */}
              <div className="flex items-center justify-between rounded-2xl border border-slate-700 bg-gradient-to-r from-gray-900 to-slate-800 p-4 sm:p-5">
                <div className="space-y-1">
                  <div className="font-['Space_Grotesk'] text-base font-semibold text-white">
                    Driver Safety / SOS
                  </div>
                  <div className="font-sans text-xs text-gray-400">
                    Attaches trip, location &amp; vehicle context
                  </div>
                </div>
                <div className="flex size-14 items-center justify-center rounded-2xl border-[3px] border-orange-500 bg-white shadow-lg">
                  <span className="font-['Space_Grotesk'] text-xs font-bold text-zinc-900">
                    SOS
                  </span>
                </div>
              </div>

              {/* Row 5: Acknowledgment */}
              <div className="flex items-center justify-between rounded-xl border border-gray-800 bg-zinc-900/90 px-4 py-3.5">
                <span className="font-sans text-xs font-normal text-gray-400">Acknowledgment</span>
                <span className="rounded-full bg-amber-400/10 px-3 py-1 font-sans text-xs font-semibold text-orange-300">
                  Awaiting server confirmation
                </span>
              </div>
            </div>
          </div>
        </div>
            </ScrollReveal>
    </section>
  );
}
