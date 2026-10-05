"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle, Clock3, RotateCw, Check, Cross, CrossIcon, X } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function UnconfirmedDetailsSection() {
  const [isChecking, setIsChecking] = useState(false);
  const [lastChecked, setLastChecked] = useState("2 minutes ago");

  const handleCheckAgain = () => {
    setIsChecking(true);
    setTimeout(() => {
      setIsChecking(false);
      setLastChecked("Just now");
    }, 900);
  };

  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24 border-b border-neutral-100">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Header Description Column */}
          <ScrollReveal className="lg:col-span-5 flex flex-col gap-4">
            <h2 className="text-3xl sm:text-4xl font-semibold font-heading text-[#12131C] leading-tight tracking-tight">
              Here&apos;s what we <br className="hidden sm:inline" />
              couldn&apos;t confirm
            </h2>
            <p className="text-base font-normal font-sans text-neutral-600 leading-relaxed max-w-[480px]">
              We check eligibility, availability and your quote separately, so you can see exactly which part needs another option.
            </p>
          </ScrollReveal>

          {/* Status Breakdown Card */}
          <ScrollReveal delay={0.1} className="lg:col-span-7">
            <div className="w-full bg-white rounded-2xl border border-neutral-200/90 shadow-sm overflow-hidden flex flex-col">
              {/* Row 1: Eligible */}
              <div className="px-6 sm:px-7 py-5 sm:py-6 border-b border-neutral-100 flex items-start gap-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5 stroke-[2]" />
                </div>
                <div className="flex-1 flex flex-col gap-1">
                  <h3 className="text-base sm:text-lg font-semibold font-heading text-neutral-900 leading-snug">
                    XL is offered at SFO
                  </h3>
                  <p className="text-xs sm:text-sm font-normal font-sans text-neutral-500 leading-relaxed">
                    This ride type is set up for your airport and terminal.
                  </p>
                </div>
                <span className="shrink-0 px-3 py-1 rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700 text-xs font-semibold font-sans">
                  Eligible
                </span>
              </div>

              {/* Row 2: Not Available */}
              <div className="px-6 sm:px-7 py-5 sm:py-6 bg-amber-50/30 border-b border-neutral-100 flex items-start gap-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl text-amber-700 flex items-center justify-center shrink-0">
                  <X className="w-5 h-5 stroke-[2]" />
                </div>
                <div className="flex-1 flex flex-col gap-1">
                  <h3 className="text-base sm:text-lg font-semibold font-heading text-neutral-900 leading-snug">
                    XL at 05:40 on Tue 13 Oct
                  </h3>
                  <p className="text-xs sm:text-sm font-normal font-sans text-neutral-600 leading-relaxed">
                    No XL vehicle can be confirmed for this pickup time right now.
                  </p>
                </div>
                <span className="shrink-0 px-3 py-1 rounded-full border border-amber-300 bg-amber-100 text-amber-800 text-xs font-semibold font-sans">
                  Not available
                </span>
              </div>

              {/* Row 3: Needs Refresh */}
              <div className="px-6 sm:px-7 py-5 sm:py-6 border-b border-neutral-100 flex items-start gap-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <Clock3 className="w-5 h-5 stroke-[2]" />
                </div>
                <div className="flex-1 flex flex-col gap-1">
                  <h3 className="text-base sm:text-lg font-semibold font-heading text-neutral-900 leading-snug">
                    Your earlier quote
                  </h3>
                  <p className="text-xs sm:text-sm font-normal font-sans text-neutral-500 leading-relaxed">
                    It has expired. You&apos;ll see a fresh quote before you book anything.
                  </p>
                </div>
                <span className="shrink-0 px-3 py-1 rounded-full border border-neutral-200 bg-neutral-100 text-neutral-700 text-xs font-semibold font-sans">
                  Needs refresh
                </span>
              </div>

              {/* Card Footer */}
              <div className="px-6 sm:px-7 py-4 bg-neutral-50 flex items-center justify-between flex-wrap gap-3">
                <span className="text-xs sm:text-sm font-normal font-sans text-neutral-500">
                  Last checked {lastChecked}
                </span>

                <button
                  type="button"
                  onClick={handleCheckAgain}
                  disabled={isChecking}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold font-sans text-[#2457FF] hover:text-blue-700 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <RotateCw className={`w-4 h-4 ${isChecking ? "animate-spin" : ""}`} />
                  <span>{isChecking ? "Checking..." : "Check again"}</span>
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
