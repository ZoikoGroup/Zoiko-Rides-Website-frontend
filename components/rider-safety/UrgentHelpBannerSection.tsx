"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function UrgentHelpBannerSection() {
  return (
    <section id="urgent-guidance" className="w-full bg-white py-16 sm:py-20">
      
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center gap-6 px-6 sm:px-10 lg:px-16">

        {/* Banner Card */}
        <div className="flex w-full flex-col items-start justify-between gap-6 rounded-[20px] border-2 border-blue-600 bg-slate-900 p-6 sm:p-9 lg:flex-row lg:items-center">
          {/* Left Icon & Text */}
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-3xl bg-blue-600 text-xl font-bold text-white shadow-md">
              !
            </div>
            <div className="flex flex-col gap-2">
              <h2 className="font-['Space_Grotesk'] text-xl font-bold text-white sm:text-2xl">
                Need urgent help right now?
              </h2>
              <p className="max-w-[560px] font-sans text-sm font-normal text-slate-300 leading-relaxed">
                If you&apos;re in an active trip and feel unsafe, use the dedicated Rider Safety action in your live trip. It&apos;s built for priority handling and current trip context where supported.
              </p>
            </div>
          </div>

          {/* Right Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="#states"
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-5 py-3 font-sans text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0"
            >
              Open urgent safety guidance
            </Link>
            <Link
              href="/report-an-issue"
              className="inline-flex items-center justify-center rounded-full border border-white/40 px-5 py-3 font-sans text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 active:translate-y-0"
            >
              Report an issue
            </Link>
          </div>
        </div>

        {/* Disclaimer Note */}
        <p className="max-w-[800px] text-center font-sans text-xs text-slate-600 leading-relaxed">
          Local emergency guidance is shown only where current market policy supplies it. We never invent an emergency number or local process — if it isn&apos;t shown, use your local emergency service directly.
        </p>
            </ScrollReveal>
    </section>
  );
}
