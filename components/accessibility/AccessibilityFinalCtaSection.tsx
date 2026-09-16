"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function AccessibilityFinalCtaSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-center px-6 sm:px-10 lg:px-[140px]">
        <div className="flex w-full flex-col items-center gap-3 rounded-[28px] bg-[#12131c] px-6 py-12 text-center sm:px-12 sm:py-16 lg:px-[100px]">
          <span className="font-['Inter'] text-[13px] font-semibold uppercase tracking-[0.78px] text-[#8fa5ff]">
            · Driver Safety · Rider Safety · Report an Issue
          </span>

          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-[-0.38px] text-white sm:text-4xl md:text-[38px] md:leading-[46px]">
            Set your needs once. Carry them every ride
          </h2>

          <p className="max-w-[560px] font-['Inter'] text-base leading-relaxed text-[#b7b9c8]">
            Add or update your preferences in the ZoikoRide app, or reach
            accessibility support if you have a question first.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-4">
            <Link
              href="#capability-matching"
              className="inline-flex items-center justify-center rounded-full bg-[#2457ff] px-[26px] py-[14px] font-['Inter'] text-[15px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1d47d6] active:translate-y-0"
            >
              Set up my accessibility needs
            </Link>
            <Link
              href="/rider-support"
              className="inline-flex items-center justify-center rounded-full border border-white/35 px-[26px] py-[14px] font-['Inter'] text-[15px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 active:translate-y-0"
            >
              Go to Support
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
