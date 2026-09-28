"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function AirportTravelFinalCtaSection() {
  return (
    <section className="w-full bg-white pb-20 pt-8 sm:pb-28">
      <ScrollReveal className="mx-auto max-w-[1100px] px-6 sm:px-10">
        <div className="relative overflow-hidden rounded-3xl bg-[#0A1128] px-8 py-16 text-center text-white shadow-2xl sm:px-16 md:py-20">
          {/* Subtle Ambient Light */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-80 w-80 rounded-full bg-blue-600/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-80 w-80 rounded-full bg-indigo-600/15 blur-3xl" />

          <div className="relative mx-auto flex max-w-[700px] flex-col items-center gap-4">
            <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight sm:text-4xl">
              Ready to plan airport travel for your team?
            </h2>
            <p className="font-sans text-base leading-relaxed text-[#A5B4CB] sm:text-lg">
              Talk to sales to set up policy, payer and capacity assurance for your organization.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/business-talk-to-sales"
                className="inline-flex items-center justify-center rounded-full bg-blue-600 px-7 py-3.5 font-['Space_Grotesk'] text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0"
              >
                Talk to sales
              </Link>
              <Link
                href="#whats-covered"
                className="inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-3.5 font-['Space_Grotesk'] text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 active:translate-y-0"
              >
                See how it works
              </Link>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
