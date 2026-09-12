"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const TRUTH_CARDS = [
  {
    title: "No options right now",
    description: "Nothing is currently eligible — try editing your trip or scheduling ahead.",
    icon: "/images/compare-ride-options/SVG.svg",
    iconBg: "bg-gray-200",
  },
  {
    title: "Market not yet supported",
    description: "No cards, no fabricated price — check Locations instead.",
    icon: "/images/compare-ride-options/SVG1.svg",
    iconBg: "bg-gray-200",
  },
  {
    title: "Outside service area",
    description: "Shown as its own distinct state — not blended with \"no options.\"",
    icon: "/images/compare-ride-options/SVG2.svg",
    iconBg: "bg-gray-200",
  },
  {
    title: "Accessibility mismatch",
    description: "A hard requirement never falls back to an incompatible ride.",
    icon: "/images/compare-ride-options/SVG3.svg",
    iconBg: "bg-gray-200",
  },
  {
    title: "Stale results",
    description: "We'll prompt a refresh rather than let old data linger.",
    icon: "/images/compare-ride-options/SVG5.svg",
    iconBg: "bg-orange-100",
  },
  {
    title: "Quote expired",
    description: "Continuing is blocked until a fresh quote is pulled.",
    icon: "/images/compare-ride-options/SVG6.svg",
    iconBg: "bg-orange-100",
  },
  {
    title: "Partial price failure",
    description: "Unavailable price shows as unavailable — never a guessed amount.",
    icon: "/images/compare-ride-options/SVG7.svg",
    iconBg: "bg-orange-100",
  },
  {
    title: "Partial ETA failure",
    description: "Timing shows as unavailable while eligibility stays valid.",
    icon: "/images/compare-ride-options/SVG8.svg",
    iconBg: "bg-orange-100",
  },
  {
    title: "Handoff failed",
    description: "Your trip and selection are preserved — retry or use an approved fallback.",
    icon: "/images/compare-ride-options/SVG4.svg",
    iconBg: "bg-orange-100",
  },
];

export function TruthOverConversionSection() {
  return (
    <section className="bg-stone-100 py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-8">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col gap-2">
          <div className="text-zinc-500 text-xs font-semibold font-heading tracking-tight uppercase">
            IF NOTHING MATCHES, OR SOMETHING&apos;S OFF
          </div>
          <h2 className="text-zinc-900 text-3xl sm:text-4xl font-bold font-heading leading-tight">
            Truth over conversion, always
          </h2>
          <p className="text-zinc-600 text-base font-normal font-sans">
            Every state below is shown honestly — never a fabricated option or a silent fallback.
          </p>
        </ScrollReveal>

        {/* 9 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TRUTH_CARDS.map((card, idx) => (
            <ScrollReveal key={card.title} delay={idx * 0.04} className="h-full">
              <div className="h-full p-5 sm:p-6 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-200 flex flex-col justify-start items-start gap-2.5 shadow-xs">
                <div className={`size-8 ${card.iconBg} rounded-lg flex items-center justify-center shrink-0`}>
                  <Image
                    src={card.icon}
                    alt={card.title}
                    width={16}
                    height={16}
                    className="size-4 object-contain"
                  />
                </div>
                <div className="text-zinc-900 text-sm font-bold font-heading pt-1">
                  {card.title}
                </div>
                <p className="text-zinc-600 text-xs font-normal font-sans leading-relaxed">
                  {card.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
