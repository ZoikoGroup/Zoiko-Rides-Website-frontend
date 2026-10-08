"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function AccessibilitySafetySupportSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0A1128] py-16 sm:py-20 md:py-24">
      {/* Background Gradient / Image Overlay */}
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <Image
          src="/images/business-guest-travel/Gradient (1).png"
          alt=""
          fill
          className="object-cover"
        />
      </div>

      <ScrollReveal className="relative mx-auto flex w-full max-w-[1360px] flex-col gap-10 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[850px] flex-col items-start gap-3">
          <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-[#88A4C4]">
            STRUCTURED, NOT A BADGE
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-white sm:text-4xl md:text-[40px]">
            Accessibility, safety &amp; support
          </h2>
        </div>

        {/* 2 Glassmorphism Cards Grid */}
        <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Card 1: Accessibility */}
          <div className="flex flex-col justify-between rounded-[20px] border border-[#222E48] bg-[#11192C]/80 p-7 backdrop-blur-md">
            <div className="flex flex-col gap-3">
              <h3 className="font-['Space_Grotesk'] text-base font-bold text-white sm:text-lg">
                Accessibility
              </h3>

              <p className="font-sans text-xs leading-relaxed text-slate-300 sm:text-sm">
                Structured functional capability requirements — never a single &ldquo;accessible&rdquo; badge or a medical-diagnosis field.
              </p>

              {/* Pills */}
              <div className="mt-4 flex flex-wrap gap-2.5">
                <span className="rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-1.5 font-sans text-xs text-slate-200">
                  Wheelchair access
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-1.5 font-sans text-xs text-slate-200">
                  Service animal
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-1.5 font-sans text-xs text-slate-200">
                  Communication preference
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-1.5 font-sans text-xs text-slate-200">
                  Additional time at pickup
                </span>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10">
                <Link
                  href="/business-safety-accessibility"
                  className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-blue-400 transition-colors hover:text-blue-300"
                >
                  <span>Explore accessibility features</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Card 2: Safety & support */}
          <div className="flex flex-col justify-between rounded-[20px] border border-[#222E48] bg-[#11192C]/80 p-7 backdrop-blur-md">
            <div className="flex flex-col gap-3">
              <h3 className="font-['Space_Grotesk'] text-base font-bold text-white sm:text-lg">
                Safety &amp; support, kept distinct
              </h3>

              <p className="font-sans text-xs leading-relaxed text-slate-300 sm:text-sm">
                Urgent safety stays immediately accessible and independent of marketing, analytics and the general support queue. Ordinary trip issues route through configured Support paths.
              </p>

              {/* Pills */}
              <div className="mt-4 flex flex-wrap gap-2.5">
                <span className="rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-1.5 font-sans text-xs text-slate-200">
                  Independent safety entry
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-1.5 font-sans text-xs text-slate-200">
                  General support, separate queue
                </span>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-4">
                <Link
                  href="/rider-safety"
                  className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-red-400 transition-colors hover:text-red-300"
                >
                  <span>Safety guidance</span>
                  <span>→</span>
                </Link>
                <Link
                  href="/business-support"
                  className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-blue-400 transition-colors hover:text-blue-300"
                >
                  <span>Support queue</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
