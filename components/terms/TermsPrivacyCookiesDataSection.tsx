"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const DATA_CARDS = [
  {
    title: "Privacy",
    subtitle: "Data use & rights",
    href: "/privacy",
  },
  {
    title: "Cookies",
    subtitle: "Tracking disclosure",
    href: "/cookies",
  },
  {
    title: "Cookie settings",
    subtitle: "Manage preferences",
    href: "/cookie-settings",
  },
  {
    title: "Communications",
    subtitle: "Notices & consent",
    href: "/contact",
  },
  {
    title: "Data requests",
    subtitle: "Access & deletion",
    href: "/contact",
  },
];

export function TermsPrivacyCookiesDataSection() {
  return (
    <section className="bg-white border-b border-stone-200 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-4xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-10">
              Privacy, cookies, communications &amp; data
            </h2>
            <p className="mt-3 text-base text-gray-600 font-['Inter'] leading-6">
              This page cross-references these topics at a high level only — the specialist destinations below hold the authoritative detail.
            </p>
          </div>
        </ScrollReveal>

        {/* 5 Cards Grid */}
        <ScrollReveal delay={0.1}>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {DATA_CARDS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="flex flex-col justify-start rounded-2xl bg-neutral-50 p-5 border border-stone-200 shadow-sm hover:border-stone-300 transition-colors"
              >
                <div className="text-sm font-bold text-zinc-900 font-['Inter'] leading-5">
                  {card.title}
                </div>
                <div className="mt-1 text-xs text-gray-500 font-['Inter'] leading-5">
                  {card.subtitle}
                </div>
              </Link>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
