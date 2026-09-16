"use client";

import { Clock } from "lucide-react";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function ExistingCustomerBannerSection() {
  return (
    <section className="w-full bg-[#F5F4F1] py-10 sm:py-14">
      
      <ScrollReveal className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-16">

        <div className="flex flex-col items-center justify-between gap-6 rounded-[20px] border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:p-8">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Clock className="h-6 w-6" />
                
            </div>

            <div className="flex flex-col">
              <h3 className="font-['Space_Grotesk'] text-base font-bold text-gray-900 sm:text-lg">
                Already a Zoiko for Business customer?
              </h3>
              <p className="mt-1 font-sans text-xs leading-relaxed text-slate-600 sm:text-sm">
                This page is for prospective organizations. If you need help with an existing account, ride, billing or policy issue, Business Support gets you there faster.
              </p>
            </div>
          </div>

          <div className="shrink-0 w-full sm:w-auto">
            <Link
              href="/business-support"
              className="inline-flex w-full items-center justify-center rounded-full bg-blue-600 px-6 py-3 font-sans text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all duration-200 hover:bg-blue-500 sm:w-auto"
            >
              Go to Support
            </Link>
          </div>
        </div>
            </ScrollReveal>
    </section>
  );
}
