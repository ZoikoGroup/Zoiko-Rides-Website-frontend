"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function FinalCtaSection() {
  return (
    <section className="w-full bg-white">
      {/* Mobile: compact bar, no photo/gradient */}
      <ScrollReveal className="mx-auto flex w-full flex-col items-center gap-4 px-6 py-8 lg:hidden">
        <p className="font-['Space_Grotesk'] text-base font-semibold text-[#12131c]">
          Ready when you are.
        </p>
        <Link
          href="/get-a-ride"
          className="inline-flex items-center justify-center rounded-full bg-[#2457ff] px-8 py-3.5 font-['Space_Grotesk'] text-sm font-semibold text-white transition-colors hover:bg-[#1d47d6]"
        >
          Get a ride
        </Link>
      </ScrollReveal>

      {/* Desktop: full CTA banner with background photo */}
      <ScrollReveal className="mx-auto hidden w-full max-w-[1760px] flex-col items-center px-10 py-[70px] lg:flex lg:px-[140px]">
        <div className="relative flex w-full flex-col items-center overflow-hidden rounded-3xl py-[70px]">
          <div aria-hidden className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-b from-[#0c1323] to-[rgba(12,19,35,0.9)]" />
            <Image
              src="/images/safety-overview/final-cta-background.jpg"
              alt=""
              fill
              unoptimized
              className="object-cover opacity-10"
              sizes="100vw"
            />
          </div>

          <div className="relative flex w-full max-w-[640px] flex-col items-center gap-3 px-6 text-center">
            <span className="font-['Space_Grotesk'] text-[13px] font-semibold uppercase tracking-[0.26px] text-[#9da2b3]">
              Ready When You Are
            </span>
            <h2 className="font-['Space_Grotesk'] text-[40px] font-bold leading-[44.8px] tracking-[-0.4px] text-white">
              Safety that travels with every ride
            </h2>
            <p className="font-['Inter'] text-base leading-relaxed text-[#d6d8e2]">
              Get a ride now, or open the safety path that fits what you need
              right now.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-4">
              <Link
                href="/get-a-ride"
                className="inline-flex items-center justify-center rounded-full bg-[#2457ff] px-[26px] py-[17.5px] font-['Space_Grotesk'] text-[15px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1d47d6] active:translate-y-0"
              >
                Get a ride
              </Link>
              <Link
                href="/safety"
                className="inline-flex items-center justify-center rounded-full border border-white/50 px-[26px] py-[15px] font-['Space_Grotesk'] text-[15px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10 active:translate-y-0"
              >
                Explore Safety
              </Link>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
