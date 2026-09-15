"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const CARDS = [
  {
    title: "App, not eligibility",
    description:
      "The app UI does not invent eligibility. Readiness combines verified identity, driver credentials, vehicle eligibility and market policy.",
    icon: "/images/driver-resource-driver-app/icon (1).png",
  },
  {
    title: "Earnings & payouts",
    description:
      "Earnings and payout status come from governed financial truth, calculated directly and ledger-derived with full transparency.",
    icon: "/images/driver-resource-driver-app/icon (3).png",
  },
  {
    title: "Safety & appeals",
    description:
      "Safety and adverse actions have dedicated evidence and review paths with human governance where applicable.",
    icon: "/images/driver-resource-driver-app/icon (2).png",
  },
];

export function WhatDriverAppIsSection() {
  return (
    <section className="bg-[#F8FAFC] py-16 sm:py-24 overflow-hidden border-b border-stone-200/60">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-10">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col justify-start items-start gap-4 max-w-4xl">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-zinc-900 leading-tight">
            What the Driver app is
          </h2>
          <p className="text-slate-600 text-base sm:text-lg font-normal font-sans leading-relaxed sm:leading-8">
            The Driver app is the driver channel for the source-governed driver journey. It
            gives you tools for identity and readiness context, availability, ride offers,
            navigation context, trip execution, earnings, payout status, safety and appeals with
            each outcome controlled by the authoritative Zoiko Rides domains.
          </p>
        </ScrollReveal>

        {/* 3 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          {CARDS.map((card, idx) => (
            <ScrollReveal key={card.title} delay={idx * 0.08} className="h-full">
              <div className="h-full p-8 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-200 hover:outline-blue-600 hover:shadow-md transition-all duration-200 flex flex-col justify-start items-start gap-4">
                <div className="size-12 p-2 bg-slate-100 rounded-xl flex items-center justify-center shrink-0">
                  <Image
                    src={card.icon}
                    alt={card.title}
                    width={32}
                    height={32}
                    className="size-8 object-contain"
                  />
                </div>

                <div className="flex flex-col gap-2 pt-2">
                  <h3 className="text-zinc-900 text-xl font-bold font-heading">
                    {card.title}
                  </h3>
                  <p className="text-slate-600 text-base font-normal font-sans leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
