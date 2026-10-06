"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowDown } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function AuthorizedLeasedHeroSection() {
  const handleScrollToPrep = () => {
    const el = document.getElementById("market-prep");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative w-full bg-white py-12 sm:py-16 lg:py-20 border-b border-neutral-100">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Heading, Subtitle & Action Buttons */}
          <ScrollReveal className="lg:col-span-7 flex flex-col items-start gap-6">
            <div className="space-y-4 max-w-[560px]">
              <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-semibold font-heading text-[#12131C] leading-[1.12] tracking-tight">
                Using an authorized or <br />
                leased vehicle
              </h1>
              <p className="text-base sm:text-lg font-normal font-sans text-neutral-600 leading-relaxed max-w-[540px]">
                You may be able to continue with a vehicle you don’t personally own. What applies depends on your market, the vehicle relationship, insurance, documents and product requirements. Final eligibility is verified during onboarding.
              </p>
            </div>

            {/* CTAs */}
            <div className="pt-4 flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={handleScrollToPrep}
                className="h-12 min-h-[48px] px-6 bg-[#2457FF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-xl text-base font-semibold font-sans inline-flex items-center justify-center gap-2 transition-all duration-200 shadow-md shadow-blue-500/20"
              >
                <span>Check what applies to you</span>
              </button>
              <Link
                href="/vehicle-requirements"
                className="h-12 min-h-[48px] px-6 bg-white hover:bg-neutral-50 active:bg-neutral-100 text-[#12131C] rounded-xl border border-neutral-300 text-base font-semibold font-sans inline-flex items-center justify-center gap-2 transition-all duration-200"
              >
                <span>Back to Vehicle Requirements</span>
              </Link>
            </div>
          </ScrollReveal>

          {/* Right Column: Hero Visual */}
          <ScrollReveal delay={0.15} className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[580px] h-[360px] sm:h-[440px] lg:h-[480px] rounded-3xl overflow-hidden shadow-xl border border-neutral-200/80">
              <Image
                src="/images/authorized-leased-vehicle/Driver leaning against a dark sedan.png"
                alt="Driver with authorized or leased vehicle"
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 580px"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
