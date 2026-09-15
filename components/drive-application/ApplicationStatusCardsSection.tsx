"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function ApplicationStatusCardsSection() {
  return (
    <section className="bg-white py-16 sm:py-24 overflow-hidden border-b border-stone-200/60">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col items-center gap-12">
        {/* Header */}
        <ScrollReveal className="flex flex-col items-center text-center gap-2">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-zinc-900 leading-tight">
            Application Status
          </h2>
          <p className="text-slate-600 text-base sm:text-lg font-normal font-sans">
            Your application is currently in progress. Here&apos;s what&apos;s happening next.
          </p>
        </ScrollReveal>

        {/* 3 Status Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {/* Card 1: Verified */}
          <ScrollReveal delay={0.05} className="h-full">
            <div className="h-full p-8 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-stone-200 flex flex-col justify-start items-start gap-4 shadow-xs">
              <span className="px-4 py-1.5 bg-emerald-50 text-emerald-600 rounded-full text-xs font-bold font-sans tracking-wide">
                VERIFIED
              </span>

              <div className="flex flex-col gap-2 pt-1">
                <h3 className="text-zinc-900 text-lg font-bold font-heading">
                  Identity Confirmed
                </h3>
                <p className="text-slate-600 text-sm font-normal font-sans leading-relaxed">
                  Your identity information was successfully verified on March 15, 2024.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 2: Action Required (Highlighted) */}
          <ScrollReveal delay={0.1} className="h-full">
            <div className="h-full p-8 bg-gradient-to-b from-white to-amber-50/40 rounded-3xl outline outline-2 outline-offset-[-2px] outline-orange-500/80 shadow-md flex flex-col justify-between items-start gap-4">
              <div className="flex flex-col items-start gap-4">
                <span className="px-4 py-1.5 bg-orange-100 text-orange-700 rounded-full text-xs font-bold font-sans tracking-wide">
                  ACTION REQUIRED
                </span>

                <div className="flex flex-col gap-2 pt-1">
                  <h3 className="text-zinc-900 text-lg font-bold font-heading">
                    License Verification Pending
                  </h3>
                  <p className="text-slate-600 text-sm font-normal font-sans leading-relaxed">
                    We received your license upload. Verification is in progress. This typically
                    takes 1-2 business days.
                  </p>
                </div>
              </div>

              <Link
                href="/driver-requirements"
                className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-700 font-semibold font-sans text-sm pt-2 group"
              >
                <span>Complete Verification</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          </ScrollReveal>

          {/* Card 3: Pending */}
          <ScrollReveal delay={0.15} className="h-full">
            <div className="h-full p-8 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-stone-200 flex flex-col justify-start items-start gap-4 shadow-xs">
              <span className="px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-xs font-bold font-sans tracking-wide">
                PENDING
              </span>

              <div className="flex flex-col gap-2 pt-1">
                <h3 className="text-zinc-900 text-lg font-bold font-heading">
                  Vehicle Documentation
                </h3>
                <p className="text-slate-600 text-sm font-normal font-sans leading-relaxed">
                  Once your license is verified, you&apos;ll be able to proceed with vehicle
                  registration and insurance verification.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
