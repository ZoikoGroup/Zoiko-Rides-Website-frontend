"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function AccessibilityHeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#12131c] py-16 sm:py-[70px]">
      <ScrollReveal className="relative mx-auto flex w-full max-w-[1440px] flex-col items-center gap-12 px-6 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:gap-14 lg:px-[140px]">
        {/* Left Content */}
        <div className="flex w-full max-w-[520px] flex-1 flex-col items-start gap-[18px]">
          <span className="font-['Inter'] text-[13px] font-semibold uppercase tracking-[0.78px] text-[#8fa5ff]">
            Safety &amp; Accessibility · Accessibility
          </span>

          <h1 className="font-['Space_Grotesk'] text-[36px] font-bold leading-[1.1] tracking-[-0.5px] text-white sm:text-[44px] md:text-[50px] md:leading-[55px]">
            Accessibility, designed into the ride — not bolted on.
          </h1>

          <p className="font-['Inter'] text-base leading-relaxed text-[#b7b9c8] sm:text-[17px] sm:leading-[26.35px]">
            Tell us what you need once. We match it to a vehicle that can
            actually fulfill it, keep that requirement through every
            reassignment, and tell you the truth when a match isn&apos;t
            available yet.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1 pb-1">
            <Link
              href="#capability-matching"
              className="inline-flex items-center justify-center rounded-full bg-[#2457ff] px-[26px] py-[14px] font-['Inter'] text-[15px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1d47d6] active:translate-y-0"
            >
              Set up my accessibility needs
            </Link>
            <Link
              href="#accessible-sos"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#ff5e1a] bg-white px-[26px] py-[14px] font-['Inter'] text-[15px] font-bold text-[#12131c] transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange-50 active:translate-y-0"
            >
              <span className="size-2 shrink-0 rounded-full bg-[#ff5e1a]" />
              Accessible SOS
            </Link>
          </div>

          <p className="font-['Inter'] text-base leading-relaxed text-[#b7b9c8] sm:text-[17px] sm:leading-[26.35px]">
            Vehicle types, market availability, extra-time durations and
            support channels are market- and configuration-specific.
          </p>
        </div>

        {/* Right Image */}
        <div className="relative h-[320px] w-full max-w-[522px] flex-shrink-0 overflow-hidden rounded-[20px] border border-[#2c2e3d] shadow-[0px_30px_60px_-20px_rgba(0,0,0,0.5)] sm:h-[420px]">
          <Image
            src="/images/accessibility/wheelchair-user-boarding-vehicle.jpg"
            alt="A woman using a wheelchair outdoors, representing independent mobility"
            fill
            className="object-cover"
            priority
            unoptimized
            sizes="(max-width: 1024px) 100vw, 522px"
          />
        </div>
      </ScrollReveal>
    </section>
  );
}
