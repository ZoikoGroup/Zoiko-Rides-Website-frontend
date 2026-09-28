"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function ThreeSeparateSafetyDomainsSection() {
  return (
    <section id="three-domains" className="w-full bg-slate-50 py-20">
      
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-start gap-10 px-6 sm:px-10 lg:px-16">

        {/* Header */}
        <div className="flex flex-col items-start gap-3">
          <span className="font-['Space_Grotesk'] text-xs font-semibold tracking-wider text-blue-600 uppercase">
            KNOW WHICH PATH TO USE
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-gray-900 sm:text-4xl md:text-[40px]">
            Three separate domains — never blended.
          </h2>
        </div>

        {/* 3 Domain Cards */}
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
          {/* Card 1: Urgent Safety (Dark Card) */}
          <div className="flex flex-col justify-between rounded-2xl bg-gray-900 p-6 sm:p-7 shadow-xl">
            <div>
              <h3 className="font-['Space_Grotesk'] text-lg font-bold text-white sm:text-xl">
                Urgent Safety
              </h3>
              <p className="mt-3 font-sans text-xs sm:text-sm text-slate-300 leading-relaxed">
                An active-trip safety concern, right now. Use the in-trip Rider Safety action — this page never substitutes for it.
              </p>
            </div>

            <div className="mt-6">
              <Link
                href="#states"
                className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 font-sans text-xs sm:text-sm font-bold text-gray-900 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-100 active:translate-y-0"
              >
                Urgent safety guidance
              </Link>
            </div>
          </div>

          {/* Card 2: Report an issue & Support */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm transition-all duration-200 hover:shadow-md">
            <div>
              <h3 className="font-['Space_Grotesk'] text-lg font-bold text-gray-900 sm:text-xl">
                Report an issue &amp; Support
              </h3>
              <p className="mt-3 font-sans text-xs sm:text-sm text-slate-600 leading-relaxed">
                Lost items, fare or receipt questions, ordinary service issues, and non-urgent accessibility concerns.
              </p>
            </div>

            <div className="mt-6">
              <Link
                href="/report-an-issue"
                className="inline-flex items-center justify-center rounded-full border border-gray-900 px-5 py-2.5 font-sans text-xs sm:text-sm font-bold text-gray-900 transition-all duration-200 hover:-translate-y-0.5 hover:bg-gray-900 hover:text-white active:translate-y-0"
              >
                Report an issue
              </Link>
            </div>
          </div>

          {/* Card 3: Insurance & Claims */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm transition-all duration-200 hover:shadow-md">
            <div>
              <h3 className="font-['Space_Grotesk'] text-lg font-bold text-gray-900 sm:text-xl">
                Insurance &amp; Claims
              </h3>
              <p className="mt-3 font-sans text-xs sm:text-sm text-slate-600 leading-relaxed">
                A separate process from the Safety Case. We never promise coverage, eligibility or an insurer outcome on this page.
              </p>
            </div>

            <div className="mt-6">
              <Link
                href="/safety"
                className="inline-flex items-center justify-center rounded-full border border-gray-900 px-5 py-2.5 font-sans text-xs sm:text-sm font-bold text-gray-900 transition-all duration-200 hover:-translate-y-0.5 hover:bg-gray-900 hover:text-white active:translate-y-0"
              >
                Learn about claims
              </Link>
            </div>
          </div>
        </div>
            </ScrollReveal>
    </section>
  );
}
