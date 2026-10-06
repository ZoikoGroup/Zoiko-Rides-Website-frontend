"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function AlternativesHeroSection() {
  return (
    <section className="relative w-full overflow-hidden py-16 sm:py-20 lg:py-24">
      {/* Background Hero Texture */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/images/airport-alternatives/Section - 01 HERO.png"
          alt="Airport ride background"
          fill
          priority
          className="object-cover object-center"
        />
      </div>

      {/* Subtle Gradient Overlays */}

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Heading, Subtitle & Actions */}
          <ScrollReveal className="lg:col-span-7 flex flex-col items-start gap-6">
            <div className="flex flex-col gap-4">
              <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-semibold font-heading text-white leading-[1.12] tracking-tight">
                Find another option <br className="hidden sm:inline" />
                for your airport ride
              </h1>
              <p className="max-w-[540px] text-base sm:text-lg font-normal font-sans text-neutral-200 leading-relaxed">
                We kept your trip details. Review what matters most, then we&apos;ll check eligible alternatives.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2 w-full sm:w-auto">
              <Link
                href="#options-match"
                className="h-12 px-7 bg-[#2457FF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-2xl text-base font-semibold font-sans inline-flex items-center justify-center gap-2 transition-all duration-200 shadow-lg shadow-blue-600/30"
              >
                Find alternatives
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/airport-rides"
                className="h-12 px-7 bg-white hover:bg-neutral-100 active:bg-neutral-200 text-[#12131C] rounded-2xl text-base font-semibold font-sans inline-flex items-center justify-center transition-all duration-200 shadow-sm"
              >
                Back to airport rides
              </Link>
            </div>

            {/* Reassurance Notice */}
            <div className="pt-4 max-w-[520px] border-t border-white/15 w-full flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/20">
                <ShieldCheck className="w-5 h-5 text-blue-400" />
              </div>
              <p className="text-sm font-normal font-sans text-neutral-300 leading-snug">
                Nothing changes or books until you review and confirm the next step.
              </p>
            </div>
          </ScrollReveal>

          {/* Right Column: Hero Visual with Trip Detail Card */}
          <ScrollReveal delay={0.15} className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-[520px]">
              {/* Primary Visual */}
              <div className="relative h-[380px] sm:h-[460px] lg:h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                <Image
                  src="/images/airport-alternatives/Two travelers with suitcases meeting their ride at the airport curb.png"
                  alt="Travelers meeting their airport ride"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 500px"
                  priority
                />
              </div>

              {/* Floating Trip Card */}
              <div className="relative lg:absolute lg:-left-10 lg:bottom-6 mt-4 lg:mt-0 w-full sm:w-[360px] bg-white rounded-2xl p-5 shadow-[0px_18px_50px_0px_rgba(18,19,28,0.24)] border border-neutral-100 flex flex-col gap-3.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold font-heading text-neutral-900">
                    Your airport trip
                  </h3>
                  <span className="px-2.5 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold font-sans">
                    Details kept
                  </span>
                </div>

                <div className="flex flex-col gap-y-2.5 text-xs sm:text-sm font-sans pt-1">
                  <div>
                    <span className="text-neutral-500 block text-xs">Airport</span>
                    <strong className="font-semibold text-neutral-900">SFO · Terminal 2</strong>
                  </div>
                  <div>
                    <span className="text-neutral-500 block text-xs">Direction</span>
                    <strong className="font-semibold text-neutral-900">To the airport</strong>
                  </div>
                  <div>
                    <span className="text-neutral-500 block text-xs">Pickup</span>
                    <strong className="font-semibold text-neutral-900">Tue 13 Oct · 05:40 PT</strong>
                  </div>
                  <div>
                    <span className="text-neutral-500 block text-xs">Group</span>
                    <strong className="font-semibold text-neutral-900">4 people · 3 bags</strong>
                  </div>
                  <div className="col-span-2 pt-1 border-t border-neutral-100">
                    <span className="text-neutral-500 block text-xs">Requested</span>
                    <strong className="font-semibold text-neutral-900">XL</strong>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
