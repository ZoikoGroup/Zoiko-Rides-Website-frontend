"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function RiderSafetyHeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-gray-900 py-16 sm:py-20">
      {/* Background Gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-gray-950/95 via-gray-900/85 to-gray-900/70" />

      
      <ScrollReveal className="relative mx-auto flex w-full max-w-[1360px] flex-col items-center gap-12 px-6 sm:px-10 lg:px-16">

        <div className="flex w-full flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
          {/* Left Content */}
          <div className="flex flex-1 flex-col items-start gap-4 max-w-[620px]">
            <span className="font-['Space_Grotesk'] text-xs font-semibold tracking-wider text-indigo-300 uppercase">
              SAFETY &amp; ACCESSIBILITY — RIDER SAFETY
            </span>

            <h1 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl md:leading-[54px]">
              Safety support for every stage of your ride.
            </h1>

            <p className="font-sans text-base font-normal leading-relaxed text-slate-300 sm:text-lg sm:leading-7">
              Before pickup, during an active trip and after a serious incident — here&apos;s what safety support looks like, and how to tell an urgent situation from a non-emergency issue.
            </p>

            {/* CTA Buttons */}
            <div className="mt-2 flex flex-wrap items-center gap-3.5">
              <Link
                href="#urgent-guidance"
                className="inline-flex items-center justify-center rounded-[42px] bg-blue-600 px-6 py-3.5 font-sans text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0"
              >
                Urgent safety guidance
              </Link>
              <Link
                href="/business-support"
                className="inline-flex items-center justify-center rounded-full border border-white/40 px-6 py-3.5 font-sans text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 active:translate-y-0"
              >
                Go to Support
              </Link>
            </div>

            {/* Note */}
            <p className="pt-2 font-sans text-xs text-slate-300 leading-relaxed">
              If you&apos;re on an active trip and need urgent help right now, use the dedicated safety action inside your live ride — not this page.
            </p>
          </div>

          {/* Right Image */}
          <div className="relative h-[320px] w-full max-w-[500px] flex-shrink-0 overflow-hidden rounded-[20px] shadow-2xl sm:h-[380px]">
            <Image
              src="/images/rider-safety/Rectangle 18.png"
              alt="Safety support for riders"
              fill
              className="object-cover rounded-[20px]"
              priority
              sizes="(max-width: 1024px) 100vw, 500px"
            />
          </div>
        </div>
            </ScrollReveal>
    </section>
  );
}
