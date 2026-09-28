"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function GuestTravelFinalCtaSection() {
  return (
    <section className="w-full bg-white py-12 sm:py-16 md:py-20">
      <ScrollReveal className="mx-auto w-full max-w-[1360px] px-6 sm:px-10 lg:px-16">
        {/* Rounded Card Banner */}
        <div className="relative overflow-hidden rounded-[28px] bg-[#0A1128] px-6 py-16 text-center sm:px-12 sm:py-20">
          {/* Background Image / Overlay */}
          <div className="pointer-events-none absolute inset-0 ">
            <Image
              src="/images/business-guest-travel/Gradient (1).png"
              alt=""
              fill
              className="object-cover"
            />
          </div>

          <div className="relative mx-auto flex max-w-[800px] flex-col items-center gap-6">
            <h2 className="font-['Space_Grotesk'] text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
              Ready to talk about guest travel?
            </h2>

            <p className="font-sans text-xs text-slate-300 sm:text-sm">
              Tell us your organization&apos;s needs — no traveler or trip details required to start.
            </p>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/business-talk-to-sales"
                className="inline-flex items-center justify-center rounded-full bg-[#2563EB] px-7 py-3 font-sans text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0"
              >
                Talk to sales
              </Link>
              <Link
                href="/business-overview"
                className="inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-3 font-sans text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 active:translate-y-0"
              >
                Business overview
              </Link>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
