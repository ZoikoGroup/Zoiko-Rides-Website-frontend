"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function FleetAlreadyOperatingSection() {
  return (
    <section className="bg-white py-12 sm:py-16 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal className="mx-auto max-w-[1160px]">
          <div className="w-full bg-[#F8FAFC] rounded-[24px] p-8 sm:p-12 lg:p-14 text-center border border-slate-100 flex flex-col items-center justify-center gap-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-[#0F172A] leading-tight">
              Already operating with Zoiko Rides?
            </h2>

            <p className="text-base sm:text-lg font-normal text-[#64748B] font-sans max-w-[600px]">
              Get support for your operational questions and account management.
            </p>

            <div className="mt-2">
              <Link
                href="/fleet-and-partner-support"
                className="h-12 px-8 py-3.5 bg-[#245DFF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-2xl text-base font-bold font-heading inline-flex items-center justify-center transition-all duration-200 shadow-sm"
              >
                Go to fleet support
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
