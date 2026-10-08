import React from "react";
import Link from "next/link";

export default function SafetyHelpSection() {
  return (
    <section className="bg-[#0C1323] w-full flex items-center justify-center px-6 lg:px-20 py-16 sm:py-20">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left Content Area */}
        <div className="flex flex-col items-start text-left">
          <span className="text-[#FFB100] font-semibold text-xs tracking-widest uppercase mb-4">
            DRIVER RESOURCES • SAFETY
          </span>
          <h1 className="text-white text-4xl sm:text-5xl font-bold tracking-tight leading-[1.15] mb-6">
            Get to the right safety help without delay.
          </h1>
          <p className="text-[#94a3b8] text-base sm:text-lg leading-relaxed max-w-xl">
            Use the emergency path for immediate or severe safety threats. For
            non-emergency incidents, reporting, claims, case follow-up or
            appeals, choose the matching route below.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 mt-8">
            <Link
              href="#emergency-flow"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E05638] hover:bg-[#C84528] px-6 py-3.5 font-['Inter'] text-sm sm:text-base font-bold text-white shadow-lg transition-all"
            >
              <span className="size-2 rounded-full bg-white animate-pulse" />
              <span>Emergency / SOS</span>
            </Link>

            <Link
              href="#route-decision"
              className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/5 hover:bg-white/10 px-6 py-3.5 font-['Inter'] text-sm sm:text-base font-semibold text-white transition-all backdrop-blur-sm"
            >
              Choose safety route
            </Link>
          </div>
        </div>

        {/* Right Image Area */}
        <div className="w-full flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[560px] aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-white/10">
            <img
              src="/images/driver/1.png"
              alt="Truck driver operating dashboard controls"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
