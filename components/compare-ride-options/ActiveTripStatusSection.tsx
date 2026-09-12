"use client";

import { Check, CheckCircle2, Clock, Dot } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const STATUS_PILLS = [
  {
    badge: "Current",
    badgeColor: "bg-green-100 text-emerald-600",
    title: "Up to date",
    description: "Reflects live eligibility and pricing for this trip.",
  },
  {
    badge: "Refreshing",
    badgeColor: "bg-emerald-50 text-blue-600",
    title: "Checking again",
    description: "We're confirming the latest options and prices.",
  },
  {
    badge: "Needs refresh",
    badgeColor: "bg-orange-100 text-yellow-700",
    title: "A bit stale",
    description: "Refresh before continuing to be sure.",
  },
  {
    badge: "Degraded",
    badgeColor: "bg-gray-200 text-zinc-500",
    title: "Partial data",
    description: "Some fields may be temporarily unavailable.",
  },
];

export function ActiveTripStatusSection() {
  return (
    <section className="bg-stone-100 py-12">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-4">
        {/* Top Active Trip Card */}
        <ScrollReveal>
          <div className="w-full px-6 sm:px-8 py-7 bg-white rounded-[20px] outline outline-1 outline-offset-[-1px] outline-stone-200 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="size-11 bg-green-100 rounded-xl flex items-center justify-center shrink-0 text-emerald-600">
                <Check className="size-6 stroke-[2.2]" />
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-zinc-900 text-xl font-bold font-heading">
                    Riverside Mall → Downtown Transit Center
                  </h2>
                 
                  <span className=" flex px-3 py-1 bg-green-100 text-emerald-600 text-xs font-bold font-heading rounded-full justify-center items-center">
                     <Dot className="size-6  text-emerald-600 "></Dot>
                    Current
                  </span>
                </div>

                <p className="text-zinc-600 text-sm font-normal font-sans">
                  Prices and timing reflect this trip right now. Market: Riverside metro.
                </p>

                <div className="flex items-center gap-1.5 pt-0.5 text-zinc-500 text-xs font-normal font-sans">
                  <Clock className="size-3.5" />
                  <span>REFRESHED 12 SECONDS AGO</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto">
              <button
                type="button"
                className="flex-1 sm:flex-initial px-6 py-3 rounded-full outline outline-1 outline-offset-[-1px] outline-zinc-900 text-zinc-900 text-base font-bold font-sans hover:bg-zinc-50 transition-colors"
              >
                Edit trip
              </button>
              <button
                type="button"
                className="flex-1 sm:flex-initial px-6 py-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-base font-bold font-sans rounded-full transition-colors"
              >
                Refresh
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* 4 Status Guide Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {STATUS_PILLS.map((pill, idx) => (
            <ScrollReveal key={pill.title} delay={idx * 0.05}>
              <div className="h-full p-4 rounded-[10px] outline outline-1 outline-offset-[-1px] outline-stone-200 bg-white/60 flex flex-col justify-start items-start gap-1.5">
                <span className={`px-3.5 py-1 rounded-full text-xs font-bold font-heading ${pill.badgeColor}`}>
                  {pill.badge}
                </span>
                <div className="text-zinc-900 text-sm font-bold font-heading pt-1">
                  {pill.title}
                </div>
                <p className="text-zinc-600 text-xs font-normal font-sans leading-5">
                  {pill.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
