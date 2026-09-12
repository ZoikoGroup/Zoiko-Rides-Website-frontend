"use client";

import { Check, CheckCircle2 } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const LIFECYCLE_STATES = [
  {
    badge: "Selected",
    badgeColor: "bg-green-100 text-emerald-600",
    title: "Holds your place",
    description: "References the current product and quote.",
  },
  {
    badge: "Near expiry",
    badgeColor: "bg-orange-100 text-yellow-700",
    title: "Quote aging",
    description: "We'll prompt a refresh soon to keep this valid.",
  },
  {
    badge: "Expired",
    badgeColor: "bg-gray-200 text-zinc-500",
    title: "Needs a new quote",
    description: "Continuing requires a fresh comparison first.",
  },
  {
    badge: "Price changed",
    badgeColor: "bg-gray-200 text-zinc-500",
    title: "Updated before booking",
    description: "We'll show the new amount — never keep the old one silently.",
  },
];

export function YourSelectionSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-8">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col gap-2">
          <div className="text-zinc-500 text-xs font-semibold font-heading tracking-tight uppercase">
            YOUR SELECTION
          </div>
          <h2 className="text-zinc-900 text-3xl sm:text-4xl font-bold font-heading leading-tight">
            Selected — not booked yet
          </h2>
        </ScrollReveal>

        {/* Selected Quote Banner */}
        <ScrollReveal delay={0.08}>
          <div className="p-6 sm:p-7 bg-gray-900 rounded-[20px] flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-white shadow-lg">
            <div className="flex items-center gap-4">
              <div className="size-11 bg-blue-400/20 rounded-xl flex items-center justify-center shrink-0 text-blue-400">
                <Check className="size-6 stroke-[2.2]" />
              </div>
              <div className="flex flex-col gap-1">
                <div className="text-white text-base font-bold font-heading">
                  Standard — Riverside Mall → Downtown Transit Center
                </div>
                <div className="text-gray-400 text-xs font-normal font-sans">
                  This references your current quote. Nothing is booked until you continue and
                  confirm.
                </div>
              </div>
            </div>

            <div className="flex items-center gap-5 w-full md:w-auto justify-between md:justify-end">
              <div className="text-white text-2xl font-bold font-heading">$18.40</div>
              <button
                type="button"
                className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-full font-bold font-sans text-base transition-colors shadow-sm"
              >
                Continue to review
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* 4 Lifecycle Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {LIFECYCLE_STATES.map((state, idx) => (
            <ScrollReveal key={state.title} delay={idx * 0.05}>
              <div className="h-full p-4 rounded-[10px] outline outline-1 outline-offset-[-1px] outline-stone-200 bg-white flex flex-col justify-start items-start gap-1.5 shadow-xs">
                <span className={`px-3.5 py-1 rounded-full text-xs font-bold font-heading ${state.badgeColor}`}>
                  {state.badge}
                </span>
                <div className="text-zinc-900 text-xs font-bold font-heading pt-1">
                  {state.title}
                </div>
                <p className="text-zinc-600 text-xs font-normal font-sans leading-relaxed">
                  {state.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
