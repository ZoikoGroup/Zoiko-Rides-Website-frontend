"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const OVERVIEW_CARDS = [
  {
    title: "Terms",
    description: "The operative service-use contract. You're reading it now.",
    active: true,
    href: "/terms",
  },
  {
    title: "Privacy",
    description: "How personal data is processed, and your rights over it.",
    active: false,
    href: "/privacy",
  },
  {
    title: "Cookies",
    description: "What cookies and tracking technologies are used, and why.",
    active: false,
    href: "/cookies",
  },
  {
    title: "Cookie settings",
    description: "Where you control your own cookie preferences.",
    active: false,
    href: "/cookie-settings",
  },
  {
    title: "Accessibility statement",
    description: "Our accessibility commitments and current status.",
    active: false,
    href: "/accessibility-statement",
  },
  {
    title: "Regulatory disclosures",
    description: "Market-specific regulatory information, where applicable.",
    active: false,
    href: "/legal/regulatory",
  },
  {
    title: "Intellectual property",
    description: "Notices and rights relating to Zoiko Rides IP.",
    active: false,
    href: "/legal/intellectual-property",
  },
  {
    title: "Help & Support",
    description: "For account, ride, and payment questions — not legal text.",
    active: false,
    href: "/ride-help",
  },
];

export function TermsOverviewSection() {
  return (
    <section id="overview" className="bg-stone-100 border-b border-stone-200 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-4xl">
            <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
              Overview
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-10">
              What the Terms cover — and what they don&apos;t
            </h2>
            <p className="mt-3 text-base text-gray-600 font-['Inter'] leading-6">
              The Terms set out the contractual relationship for using Zoiko Rides. Related topics are governed separately, so we don&apos;t duplicate them here — we link to where they actually live.
            </p>
          </div>
        </ScrollReveal>

        {/* 8 Cards Grid */}
        <ScrollReveal delay={0.1}>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
          <div className="mt-6 rounded-xl bg-white/70 border border-stone-200 p-4 max-w-4xl">
            <p className="text-gray-600 text-sm font-normal font-['Inter'] leading-5">
              Each destination above keeps its own authority. The Terms reference them rather than restating volatile content that lives — and changes — elsewhere.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
