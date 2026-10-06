"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SlidersHorizontal, RotateCw, BookmarkCheck, Headphones, Check } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function NextStepActionsSection() {
  const [rechecking, setRechecking] = useState(false);
  const [recheckedDone, setRecheckedDone] = useState(false);

  const handleCheckAgain = () => {
    setRechecking(true);
    setRecheckedDone(false);
    setTimeout(() => {
      setRechecking(false);
      setRecheckedDone(true);
      setTimeout(() => setRecheckedDone(false), 3000);
    }, 800);
  };

  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24 border-b border-neutral-100">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-32">
        <ScrollReveal className="flex flex-col items-start gap-4">
          <h2 className="text-3xl sm:text-4xl font-semibold font-heading text-[#12131C] leading-tight tracking-tight">
            There’s still a next step
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-10 items-stretch">
          {/* Left Visual Banner Card */}
          <ScrollReveal delay={0.1} className="lg:col-span-6 h-full">
            <div className="relative h-[340px] sm:h-[400px] lg:h-full w-full rounded-3xl overflow-hidden shadow-md flex items-end">
              <Image
                src="/images/airport-alternatives/Passenger working on a laptop in the back seat of a car.png"
                alt="Passenger working in ride"
                fill
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1224] via-[#0A1224]/50 to-transparent" />

              <div className="relative z-10 p-6 sm:p-8 flex flex-col gap-2 max-w-[500px]">
                <h3 className="text-2xl sm:text-3xl font-semibold font-heading text-white leading-snug">
                  No eligible alternative found yet
                </h3>
                <p className="text-sm sm:text-base font-normal font-sans text-neutral-200 leading-relaxed">
                  Try changing only the details you’re flexible on, or contact Rider Support with this trip context.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Action Cards Grid (2x2) */}
          <ScrollReveal delay={0.2} className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 h-full">
            {/* Card 1: Adjust what can change */}
            <Link
              href="#what-can-change"
              className="bg-neutral-50 hover:bg-neutral-100 transition-all duration-200 rounded-2xl p-6 flex flex-col justify-between gap-6 border border-neutral-200/80 group shadow-2xs"
            >
              <div className="w-11 h-11 rounded-xl bg-white shadow-2xs flex items-center justify-center text-[#2457FF] group-hover:scale-105 transition-transform">
                <SlidersHorizontal className="w-5 h-5 stroke-[2]" />
              </div>
              <div>
                <h4 className="text-base font-semibold font-sans text-neutral-900 group-hover:text-[#2457FF] transition-colors">
                  Adjust what can change
                </h4>
                <p className="text-xs sm:text-sm text-neutral-500 font-sans mt-1">
                  Widen your time window or ride type.
                </p>
              </div>
            </Link>

            {/* Card 2: Check again */}
            <button
              type="button"
              onClick={handleCheckAgain}
              disabled={rechecking}
              className="bg-neutral-50 hover:bg-neutral-100 transition-all duration-200 rounded-2xl p-6 flex flex-col justify-between gap-6 border border-neutral-200/80 text-left group shadow-2xs cursor-pointer"
            >
              <div className="w-11 h-11 rounded-xl bg-white shadow-2xs flex items-center justify-center text-[#2457FF] group-hover:scale-105 transition-transform">
                {recheckedDone ? (
                  <Check className="w-5 h-5 text-emerald-600 stroke-[2.5]" />
                ) : (
                  <RotateCw className={`w-5 h-5 stroke-[2] ${rechecking ? "animate-spin" : ""}`} />
                )}
              </div>
              <div>
                <h4 className="text-base font-semibold font-sans text-neutral-900 group-hover:text-[#2457FF] transition-colors">
                  {rechecking ? "Checking availability..." : recheckedDone ? "Availability refreshed" : "Check again"}
                </h4>
                <p className="text-xs sm:text-sm text-neutral-500 font-sans mt-1">
                  Airport availability changes through the day.
                </p>
              </div>
            </button>

            {/* Card 3: Keep my current request */}
            <Link
              href="/airport-rides"
              className="bg-neutral-50 hover:bg-neutral-100 transition-all duration-200 rounded-2xl p-6 flex flex-col justify-between gap-6 border border-neutral-200/80 group shadow-2xs"
            >
              <div className="w-11 h-11 rounded-xl bg-white shadow-2xs flex items-center justify-center text-[#2457FF] group-hover:scale-105 transition-transform">
                <BookmarkCheck className="w-5 h-5 stroke-[2]" />
              </div>
              <div>
                <h4 className="text-base font-semibold font-sans text-neutral-900 group-hover:text-[#2457FF] transition-colors">
                  Keep my current request
                </h4>
                <p className="text-xs sm:text-sm text-neutral-500 font-sans mt-1">
                  Nothing is changed or cancelled.
                </p>
              </div>
            </Link>

            {/* Card 4: Contact Rider Support */}
            <Link
              href="#support-share"
              className="bg-neutral-50 hover:bg-neutral-100 transition-all duration-200 rounded-2xl p-6 flex flex-col justify-between gap-6 border border-neutral-200/80 group shadow-2xs"
            >
              <div className="w-11 h-11 rounded-xl bg-white shadow-2xs flex items-center justify-center text-[#2457FF] group-hover:scale-105 transition-transform">
                <Headphones className="w-5 h-5 stroke-[2]" />
              </div>
              <div>
                <h4 className="text-base font-semibold font-sans text-neutral-900 group-hover:text-[#2457FF] transition-colors">
                  Contact Rider Support
                </h4>
                <p className="text-xs sm:text-sm text-neutral-500 font-sans mt-1">
                  Your trip details go with you.
                </p>
              </div>
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
