"use client";

import { Shield } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function WhatWeDoAndDontShareSection() {
  return (
    <section id="before-you-submit" className="w-full bg-white py-12 sm:py-16">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center gap-8 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[700px] flex-col items-center gap-3 text-center">
          <span className="font-['Inter'] text-xs font-semibold uppercase tracking-wide text-blue-600">
            Before you submit
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl md:text-[40px]">
            What we do — and don&apos;t — share
          </h2>
        </div>

        {/* Dark Privacy Highlight Box */}
        <div className="flex w-full max-w-[640px] items-start gap-3.5 rounded-2xl bg-zinc-900 p-5 shadow-lg sm:p-6">
          <Shield className="mt-1 h-5 w-5 shrink-0 text-indigo-300" />
          <p className="font-['Inter'] text-sm leading-relaxed text-slate-200">
            <span className="font-bold text-white">
              We never share your phone number, email, or exact location with a driver.
            </span>{" "}
            Any follow-up happens through our support team, using approved contact methods only — not a direct line to the driver.
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}
