"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function UrgentSafetyBanner() {
  return (
    <section className="bg-[#0B1B2B] py-12 px-6 sm:px-12 lg:px-20 xl:px-36 text-white">
      <div className="mx-auto max-w-[968px] flex flex-col justify-center items-center gap-6 text-center">
        <ScrollReveal className="flex flex-col justify-center items-center gap-5">
          <p className="text-slate-300 text-sm sm:text-base font-normal font-sans leading-relaxed max-w-3xl">
            Safety-critical issues use a dedicated path separate from general support. This ensures
            your urgent concern receives immediate attention.
          </p>

          <div className="flex flex-col items-center gap-2">
            <Link
              href="/report-an-issue"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-red-600 hover:bg-red-700 active:bg-red-800 rounded-lg text-white text-base font-bold font-sans transition-all duration-200 shadow-md group"
            >
              <span>Report Safety Issue Immediately</span>
              <ArrowUpRight className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>

            <span className="text-slate-400 text-xs sm:text-sm font-normal font-sans pt-1">
              Available 24/7 — Direct routing to safety team
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
