"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function BusinessPricingHeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#0B111E] text-white py-12 lg:py-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Headings, CTAs, and Pricing Breakdown Box */}
          <div className="lg:col-span-6 flex flex-col justify-start items-start">
            <ScrollReveal className="w-full max-w-[511px]">
              {/* Breadcrumb */}
              <div className="text-xs font-semibold font-heading tracking-tight text-[#FF9500] uppercase leading-5">
                BUSINESS / PRICING
              </div>

              {/* Main Headline */}
              <h1 className="mt-2 text-4xl sm:text-5xl font-bold font-heading text-white leading-[50px] tracking-tight">
                Business pricing
              </h1>

              {/* Orange Accent Line */}
              <div className="w-24 h-1 bg-[#FF9500] mt-3" />

              {/* Description Body */}
              <p className="mt-4 text-base font-normal text-[#94A3B8] font-sans leading-6 max-w-[460px]">
                Review current Business pricing information and what&apos;s included. Exact ride
                charges, taxes, fees, availability and contract terms may depend on the trip, market
                and agreement.
              </p>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/create-business-account"
                  className="px-6 py-3.5 bg-[#245DFF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-[999px] text-base font-semibold font-heading transition-all duration-200 outline outline-1 outline-offset-[-1px] outline-transparent shadow-sm"
                >
                  Create Business Account
                </Link>

                <Link
                  href="/business-overview#solutions"
                  className="px-6 py-3.5 bg-transparent hover:bg-white/10 text-white rounded-[999px] outline outline-1 outline-offset-[-1px] outline-white/50 text-base font-semibold font-heading transition-all duration-200"
                >
                  Explore Solutions
                </Link>
              </div>

              {/* Pricing breakdown callout box */}
              <div className="mt-6 p-5 bg-white/[0.04] rounded-2xl outline outline-1 outline-offset-[-1px] outline-slate-700/60 max-w-[480px]">
                <div className="text-xs font-bold font-heading tracking-tight text-white uppercase">
                  PRICING IS MADE UP OF
                </div>
                <div className="mt-1.5 text-xs font-normal text-[#94A3B8] font-sans leading-5">
                  Platform/plan costs, current trip fares, taxes, fees, and organization-specific
                  terms — not one fixed price
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Hero Image */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <ScrollReveal delay={0.15} className="w-full flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[541px] h-[360px] sm:h-[430px] lg:h-[466px] rounded-[20px] overflow-hidden shadow-2xl">
                <Image
                  src="/images/business-pricing/Background.png"
                  alt="Zoiko Business pricing"
                  fill
                  priority
                  className="object-cover object-center rounded-[20px]"
                  sizes="(max-width: 1024px) 100vw, 541px"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
