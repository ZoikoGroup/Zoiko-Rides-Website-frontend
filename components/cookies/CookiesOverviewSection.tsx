"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const OVERVIEW_CARDS = [
  {
    title: "Cookies",
    description: "This notice. Explains what's used and why.",
    active: true,
    href: "/cookies",
  },
  {
    title: "Cookie settings",
    description: "The single place to manage your preferences.",
    active: false,
    href: "/cookie-settings",
  },
  {
    title: "Privacy",
    description: "Broader personal-data handling, beyond cookies.",
    active: false,
    href: "/privacy",
  },
  {
    title: "Terms",
    description: "The operative service-use contract.",
    active: false,
    href: "/terms",
  },
  {
    title: "Regulatory disclosures",
    description: "Market-specific regulatory information.",
    active: false,
    href: "/legal/regulatory",
  },
];

export function CookiesOverviewSection() {
  return (
    <section className="bg-stone-100 border-b border-stone-200 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl">
            <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
              Overview
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-10">
              What this notice covers — and where to act on it
            </h2>
            <p className="mt-3 text-base text-gray-600 font-['Inter'] leading-6">
              Cookies and similar technologies support parts of how the website and app work. This page explains them. Cookie settings is where you actually manage your choices.
            </p>
          </div>
        </ScrollReveal>

        {/* 5 Cards Grid */}
        <ScrollReveal delay={0.1}>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {OVERVIEW_CARDS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className={`rounded-2xl p-4 transition-all block ${
                  card.active
                    ? "bg-indigo-50 outline outline-1 outline-blue-600 shadow-sm"
                    : "bg-white outline outline-1 outline-stone-200 hover:outline-stone-300 shadow-sm"
                }`}
              >
                <div className="text-zinc-900 text-sm font-bold font-['Inter'] leading-6">
                  {card.title}
                </div>
                <div className="mt-1 text-gray-600 text-xs font-normal font-['Inter'] leading-5">
                  {card.description}
                </div>
              </Link>
            ))}
          </div>
        </ScrollReveal>

        {/* Bottom Note */}
        <ScrollReveal delay={0.15}>
          <div className="mt-6 rounded-xl bg-white/70 border border-stone-200 p-4 max-w-3xl">
            <p className="text-gray-600 text-sm font-normal font-['Inter'] leading-5">
              We don&apos;t duplicate preference controls here — Cookie settings is always the single source of truth for what&apos;s on or off.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
