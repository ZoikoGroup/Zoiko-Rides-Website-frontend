"use client";

import Image from "next/image";
import Link from "next/link";
import { Clock, Info } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function BusinessHeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#0B111E] text-white py-12 lg:py-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Headings, Buttons, and Information */}
          <div className="lg:col-span-6 flex flex-col justify-start items-start">
            <ScrollReveal className="w-full max-w-[545px]">
              {/* Category / Breadcrumb */}
              <div className="text-xs font-semibold font-heading tracking-tight text-[#FF9500] uppercase leading-5">
                BUSINESS / BUSINESS OVERVIEW
              </div>

              {/* Main Headline */}
              <h1 className="mt-2 text-4xl sm:text-5xl font-bold font-heading text-white leading-[50px] tracking-tight">
                Business overview
              </h1>

              {/* Orange Accent Bar */}
              <div className="w-24 h-1 bg-[#FF9500] mt-3" />

              {/* Description Body */}
              <p className="mt-4 text-base font-normal text-[#94A3B8] font-sans leading-6 max-w-[480px]">
                Manage travel for your whole team with organization-level ride tools for booking,
                guests, scheduling, travel controls, billing and administration — where available for
                your market and agreement.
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
                  href="/business/sign-in"
                  className="px-6 py-3.5 bg-transparent hover:bg-white/10 text-white rounded-[999px] outline outline-1 outline-offset-[-1px] outline-white/50 text-base font-semibold font-heading transition-all duration-200"
                >
                  Business sign in
                </Link>
              </div>

              {/* Bottom Border & Info Disclaimer */}
              <div className="mt-8 pt-5 border-t border-slate-700/60 flex items-start gap-3 text-sm text-[#94A3B8] font-sans leading-6">
                <Info className="w-4 h-4 text-[#94A3B8] shrink-0 mt-1" />
                <p>
                  Zoiko for Business gives organizations a simple way to manage team travel. Arrange
                  rides, apply travel controls, and manage pricing, finance, and safety from one platform.
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Hero Image */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <ScrollReveal delay={0.15} className="w-full flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[615px] h-[360px] sm:h-[430px] lg:h-[476px] rounded-[20px] overflow-hidden shadow-2xl">
                <Image
                  src="/images/business-overview/Background (31).png"
                  alt="Zoiko Business overview"
                  fill
                  priority
                  className="object-cover object-center rounded-[20px]"
                  sizes="(max-width: 1024px) 100vw, 615px"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
