"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const PARTNERSHIP_TYPES = [
  {
    title: "Fleet Operators",
    description: "Traditional fleet operators with multiple vehicles and drivers",
    href: "/fleet-operators",
  },
  {
    title: "Dispatch-Enabled Operators",
    description: "Organizations with existing dispatch and booking systems",
    href: "/transport-partners",
  },
  {
    title: "Managed Fleet Partners",
    description: "Partners using Zoiko managed tools and infrastructure",
    href: "/fleet-operators",
  },
  {
    title: "Accessibility & Specialist Transport",
    description: "Accessibility and specialized transportation operators",
    href: "/accessibility",
  },
  {
    title: "Scheduled & Airport Transport",
    description: "Scheduled routes, corporate, and airport transportation",
    href: "/airport-rides",
  },
];

export function WhoThisPartnershipIsForSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <h2 className="text-3xl font-bold font-heading text-zinc-900 sm:text-4xl">
            Who this partnership is for
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base text-zinc-600 sm:text-lg">
            Fleet operators and transport partners in various segments can explore Zoiko
            partnerships subject to market and operational requirements.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {PARTNERSHIP_TYPES.map((item, idx) => (
            <ScrollReveal key={item.title} delay={idx * 0.08}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-zinc-200 bg-zinc-50/80 p-7 text-center transition-all duration-200 hover:-translate-y-1 hover:border-brand-blue/30 hover:bg-white hover:shadow-lg">
                <div>
                  <h3 className="text-lg font-semibold text-zinc-900 leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-zinc-600">
                    {item.description}
                  </p>
                </div>
                <div className="mt-6">
                  <Link
                    href={item.href}
                    className="inline-flex items-center text-sm font-medium text-brand-blue hover:underline"
                  >
                    Learn more &rarr;
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
