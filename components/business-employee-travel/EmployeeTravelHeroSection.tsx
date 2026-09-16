"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function EmployeeTravelHeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-gray-900 py-16 sm:py-20">
      
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center gap-12 px-6 sm:px-10 lg:px-16">

        {/* Top Hero: Split Left Info, Right Image */}
        <div className="flex w-full flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
          {/* Left Content */}
          <div className="flex flex-1 flex-col items-start gap-4 max-w-[640px]">
            <span className="font-['Space_Grotesk'] text-xs font-semibold tracking-wider text-gray-400 uppercase">
              BUSINESS · EMPLOYEE TRAVEL
            </span>

            <h1 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl md:leading-[52px]">
              Make work travel easier for employees and the organization
            </h1>

            {/* Yellow Accent Bar */}
            <div className="h-1 w-24 rounded-full bg-yellow-500" />

            <p className="font-sans text-base font-normal leading-relaxed text-slate-300 sm:text-lg sm:leading-7">
              Eligible employees get a clear way to arrange work rides, while organization policy, traveler roles, cost attribution and journey records stay governed behind the experience.
            </p>

            {/* CTA Buttons */}
            <div className="mt-2 flex flex-wrap items-center gap-3.5">
              <Link
                href="#who-this-is-for"
                className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3.5 font-sans text-base font-bold text-white shadow-lg shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0"
              >
                Understand employee travel
              </Link>
              <Link
                href="/business-talk-to-sales"
                className="inline-flex items-center justify-center rounded-full border border-white/50 px-6 py-3.5 font-sans text-base font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 active:translate-y-0"
              >
                Talk to sales
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-[300px] w-full max-w-[500px] flex-shrink-0 overflow-hidden rounded-[20px] shadow-2xl sm:h-[380px]">
            <Image
              src="/images/business-employee-travel/Rectangle 17 (8).png"
              alt="Employee travel with Zoiko Rides"
              fill
              className="object-cover rounded-[20px]"
              priority
              sizes="(max-width: 1024px) 100vw, 500px"
            />
          </div>
        </div>

        {/* 4 Connected Status Cards Strip */}
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Card 1: RIDE REQUEST */}
          <div className="flex flex-col gap-2 rounded-[20px] border border-gray-800 bg-gray-900/90 p-4 shadow-sm">
            <span className="font-sans text-[10px] font-bold tracking-tight text-gray-400">
              RIDE REQUEST
            </span>
            <div className="flex flex-col gap-1 rounded-[10px] border border-gray-800 bg-white/5 px-3 py-2">
              <span className="font-sans text-[9.5px] font-bold text-gray-500 uppercase">
                TRAVELER
              </span>
              <span className="font-sans text-xs text-gray-200">
                Employee — self or delegate
              </span>
            </div>
            <div className="flex flex-col gap-1 rounded-[10px] border border-gray-800 bg-white/5 px-3 py-2">
              <span className="font-sans text-[9.5px] font-bold text-gray-500 uppercase">
                PICKUP
              </span>
              <span className="font-sans text-xs text-gray-200">
                Office / current location
              </span>
            </div>
            <div className="flex flex-col gap-1 rounded-[10px] border border-gray-800 bg-white/5 px-3 py-2">
              <span className="font-sans text-[9.5px] font-bold text-gray-500 uppercase">
                DESTINATION
              </span>
              <span className="font-sans text-xs text-gray-200">
                Where to?
              </span>
            </div>
          </div>

          {/* Card 2: POLICY / AUTHORIZATION */}
          <div className="flex flex-col rounded-[20px] border border-gray-800 bg-gray-900/90 p-4 shadow-sm">
            <span className="mb-2 font-sans text-[10px] font-bold tracking-tight text-gray-400">
              POLICY / AUTHORIZATION
            </span>
            <div className="flex flex-col gap-0.5 border-b border-gray-800 py-2">
              <span className="font-sans text-xs text-gray-500">POLICY CHECK</span>
              <span className="font-sans text-xs font-semibold text-gray-200">Evaluating</span>
            </div>
            <div className="flex flex-col gap-0.5 border-b border-gray-800 py-2">
              <span className="font-sans text-xs text-gray-500">RESULT</span>
              <span className="font-sans text-xs font-semibold text-gray-200">Allowed</span>
            </div>
            <div className="flex flex-col gap-0.5 py-2">
              <span className="font-sans text-xs text-gray-500">APPROVAL</span>
              <span className="font-sans text-xs font-semibold text-gray-200">Not required*</span>
            </div>
          </div>

          {/* Card 3: TRIP STATUS */}
          <div className="flex flex-col gap-3.5 rounded-[20px] border border-gray-800 bg-gray-900/90 p-4 shadow-sm">
            <span className="font-sans text-[10px] font-bold tracking-tight text-gray-400">
              TRIP STATUS
            </span>
            <div className="flex flex-col gap-2 rounded-2xl border border-gray-800 bg-white/5 p-4">
              <div className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                <span className="font-sans text-[9.5px] font-bold text-emerald-400 uppercase">
                  GOVERNED TRIP
                </span>
              </div>
              <div className="font-sans text-xs font-bold text-white">
                Trip in progress
              </div>
              <div className="font-sans text-xs text-gray-400">
                Status shown to authorized admins only.
              </div>
            </div>
          </div>

          {/* Card 4: COST ATTRIBUTION / RECEIPT */}
          <div className="flex flex-col rounded-[20px] border border-gray-800 bg-gray-900/90 p-4 shadow-sm">
            <span className="mb-2 font-sans text-[10px] font-bold tracking-tight text-gray-400">
              COST ATTRIBUTION / RECEIPT
            </span>
            <div className="flex flex-col gap-0.5 border-b border-gray-800 py-2">
              <span className="font-sans text-xs text-gray-500">COST CENTER</span>
              <span className="font-sans text-xs font-semibold text-gray-200">Where configured</span>
            </div>
            <div className="flex flex-col gap-0.5 border-b border-gray-800 py-2">
              <span className="font-sans text-xs text-gray-500">RECEIPT</span>
              <span className="font-sans text-xs font-semibold text-gray-200">Issued on completion</span>
            </div>
            <div className="flex flex-col gap-0.5 py-2">
              <span className="font-sans text-xs text-gray-500">RECORD</span>
              <span className="font-sans text-xs font-semibold text-gray-200">Immutable, versioned</span>
            </div>
          </div>
        </div>
            </ScrollReveal>
    </section>
  );
}
