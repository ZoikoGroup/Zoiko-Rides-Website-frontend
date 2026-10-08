"use client";

import { CalendarDays, CalendarRange } from "lucide-react";

export default function OneRideVsSeriesSection() {
  return (
    <section className="w-full bg-[#eae8e3] px-4 pt-16 pb-10 sm:px-6 sm:pt-20 sm:pb-12 lg:px-12 xl:px-20">
      <div className="mx-auto max-w-[1240px]">
        
        {/* Section Heading */}
        <div className="max-w-[640px]">
          <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
            One ride or the whole series?
          </h2>
          <p className="mt-3.5 font-['Inter'] text-sm leading-6 text-[#475569] sm:text-base">
            Always check which one you’re changing. The product asks you to confirm before anything changes.
          </p>
        </div>

        {/* 2 Comparison Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          
          {/* Card 1: One occurrence */}
          <div className="flex flex-col rounded-3xl bg-white p-8 sm:p-10 shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-all">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EBF1FF] text-[#2457FF]">
                <CalendarDays className="h-5 w-5" />
              </div>
              <h3 className="font-['Space_Grotesk'] text-xl font-bold text-[#0B1528] sm:text-2xl">
                One occurrence
              </h3>
            </div>

            <ul className="mt-6 space-y-3 font-['Inter'] text-sm leading-6 text-[#475569] sm:text-base">
              <li className="flex items-start gap-2.5">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#475569]" />
                <span>Changes or cancels a single ride</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#475569]" />
                <span>The rest of the series stays as it is</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#475569]" />
                <span>Your current policy decides any fees</span>
              </li>
            </ul>
          </div>

          {/* Card 2: The whole series */}
          <div className="flex flex-col rounded-3xl bg-white p-8 sm:p-10 shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-all">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFEDE4] text-[#E05638]">
                <CalendarRange className="h-5 w-5" />
              </div>
              <h3 className="font-['Space_Grotesk'] text-xl font-bold text-[#0B1528] sm:text-2xl">
                The whole series
              </h3>
            </div>

            <ul className="mt-6 space-y-3 font-['Inter'] text-sm leading-6 text-[#475569] sm:text-base">
              <li className="flex items-start gap-2.5">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#475569]" />
                <span>Affects every future ride in the series</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#475569]" />
                <span>A bigger change, handled as its own step</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#475569]" />
                <span>Past rides and their records don’t change</span>
              </li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
}
