"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function DriverSafetyFinalCtaSection() {
  return (
    <section className="relative w-full bg-white py-16 sm:py-20">
      
      <ScrollReveal className="mx-auto w-full max-w-[1360px] px-6 sm:px-10 lg:px-16">

        <div className="relative overflow-hidden rounded-3xl bg-zinc-950 px-6 py-14 text-center sm:px-12 sm:py-16 shadow-2xl">
          {/* Background Image & Gradient */}
          <div className="pointer-events-none absolute inset-0 z-0">
            <Image
              src="/images/driver-safety/Section - FINAL CTA.png"
              alt="Driver Safety CTA"
              fill
              className="object-cover  mix-blend-luminosity"
              sizes="100vw"
            />
          </div>

          {/* Content */}
          <div className="relative z-10 mx-auto flex max-w-[800px] flex-col items-center gap-4">
            <span className="font-sans text-xs font-semibold uppercase tracking-wider text-indigo-300">
              Related: Safety overview · Rider safety · Accessibility · Report an issue
            </span>

            <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-white sm:text-4xl lg:text:4xl">
              Fast when urgent. Fair when it matters
            </h2>

            <p className="max-w-[620px] font-sans text-base leading-relaxed text-neutral-300 sm:text-xm">
              Explore how Driver Safety fits alongside Rider Safety and Accessibility across Zoiko Rides.
            </p>

            {/* Action Buttons */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/business-talk-to-sales"
                className="inline-flex items-center justify-center rounded-full bg-blue-600 px-7 py-3.5 font-sans text-base font-semibold text-white shadow-lg shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0"
              >
                Talk to sales
              </Link>

              <Link
                href="#urgent-safety-sos"
                className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-3.5 font-sans text-base font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 active:translate-y-0"
              >
                Driver Safety / SOS
              </Link>
            </div>
          </div>
        </div>
            </ScrollReveal>
    </section>
  );
}
