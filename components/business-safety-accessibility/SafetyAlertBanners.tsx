"use client";

import Link from "next/link";
import { AlertTriangle, HelpCircle } from "lucide-react";

export default function SafetyAlertBanners() {
  return (
    <section className="w-full">
      <div className="grid w-full grid-cols-1 lg:grid-cols-12">
        
        {/* Red Emergency Banner (Col 7 on desktop) */}
        <div className="flex flex-col justify-between bg-[#C4362B] px-6 py-8 sm:px-10 sm:py-10 lg:col-span-7 xl:px-24">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            {/* Alert Icon Badge */}
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/18 text-white backdrop-blur-sm">
              <AlertTriangle className="h-7 w-7 text-white" />
            </div>

            {/* Text Content */}
            <div className="flex flex-1 flex-col">
              <h2 className="font-['Space_Grotesk'] text-xl font-semibold leading-snug text-white sm:text-2xl">
                Someone in immediate danger?
              </h2>
              <p className="mt-1.5 font-['Inter'] text-sm leading-6 text-red-100/90 sm:text-base">
                If someone is in immediate danger or an active safety emergency, use the dedicated safety/SOS path. Call local emergency services if needed.
              </p>
            </div>
          </div>

          {/* Action Button */}
          <div className="mt-6 flex justify-start sm:mt-6 sm:justify-start lg:pl-19">
            <Link
              href="/rider-safety"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-white px-7 py-3 text-base font-semibold text-[#C4362B] shadow-sm transition-all duration-200 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#C4362B]"
            >
              Get safety help now
            </Link>
          </div>
        </div>

        {/* Non-Emergency Banner (Col 5 on desktop) */}
        <div className="flex flex-col justify-between border-t border-gray-200 bg-[#F8FAFC] px-6 py-8 sm:px-10 sm:py-10 lg:col-span-5 lg:border-t-0 lg:border-l xl:px-16">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 sm:hidden">
              <HelpCircle className="h-6 w-6 text-blue-600" />
            </div>
            
            <div className="flex flex-1 flex-col">
              <h2 className="font-['Space_Grotesk'] text-xl font-semibold leading-snug text-[#0B1528] sm:text-2xl">
                Not an emergency?
              </h2>
              <p className="mt-1.5 font-['Inter'] text-sm leading-6 text-[#475569] sm:text-base">
                General support is for non-emergency issues, like a missed assistance request or a service concern.
              </p>
            </div>
          </div>

          {/* Action Button */}
          <div className="mt-6 flex justify-start">
            <Link
              href="/business-support"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#D1D5DB] bg-white px-7 py-3 text-base font-semibold text-[#0B1528] shadow-sm transition-all duration-200 hover:border-gray-400 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Get non-emergency help
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
