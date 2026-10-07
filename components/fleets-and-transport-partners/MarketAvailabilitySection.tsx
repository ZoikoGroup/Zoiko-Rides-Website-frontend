"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const STATUS_CARDS = [
  {
    badge: "Available",
    badgeStyle: "bg-emerald-100 text-emerald-800",
    title: "Applications Open",
    description: "Partnership applications are open and actively being reviewed",
    cta: "Start Application \u2192",
    href: "/fleet-start-application",
  },
  {
    badge: "Review Only",
    badgeStyle: "bg-amber-100 text-amber-800",
    title: "Review Only",
    description: "New applications are not being accepted at this time",
    cta: "Contact Partnerships \u2192",
    href: "/fleet-contact-partnership",
  },
  {
    badge: "Paused",
    badgeStyle: "bg-orange-100 text-orange-800",
    title: "Acquisition Paused",
    description: "Partnership acquisition is temporarily paused in your market",
    cta: "Notify Me \u2192",
    href: "/contact",
  },
  {
    badge: "Unavailable",
    badgeStyle: "bg-zinc-200 text-zinc-700",
    title: "Unsupported Market",
    description: "Partnerships not available in this jurisdiction at this time",
    cta: "Learn More \u2192",
    href: "/fleet-and-partner-requirements",
  },
];

export function MarketAvailabilitySection() {
  return (
    <section className="bg-zinc-50/70 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <h2 className="text-3xl font-bold font-heading text-zinc-900 sm:text-4xl">
            Partnership availability depends on your market
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base text-zinc-600 sm:text-lg">
            Partnership status is determined by regulatory, commercial, and operational
            requirements in your area.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STATUS_CARDS.map((card, idx) => (
            <ScrollReveal key={card.title} delay={idx * 0.08}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-7 text-center shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
                <div>
                  <span
                    className={`inline-flex rounded-xl px-3 py-1 text-xs font-semibold ${card.badgeStyle}`}
                  >
                    {card.badge}
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-zinc-900">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                    {card.description}
                  </p>
                </div>
                <div className="mt-6">
                  <Link
                    href={card.href}
                    className="text-sm font-semibold text-brand-blue hover:underline"
                  >
                    {card.cta}
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Disclaimer Banner */}
        <ScrollReveal delay={0.3} className="mt-12 flex justify-center">
          <div className="max-w-6xl rounded-xl border border-blue-200 bg-zinc-100 px-6 py-4 text-center">
            <p className="text-xs font-normal leading-relaxed text-brand-blue sm:text-sm">
              Market availability is determined before onboarding begins. Check your market to see
              current partnership status and next steps.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
