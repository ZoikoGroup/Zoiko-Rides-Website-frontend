"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const MODELS = [
  {
    title: "Connect Your Existing System",
    description:
      "API and Webhook-based integration with your dispatch, booking, or fleet management system.",
    image: "/images/fleets-and-transport-partners/connect.png",
    badge: "MARKET DEPENDENT",
  },
  {
    title: "Supported Dispatch Technology",
    description:
      "Pre-built connectors for popular dispatch and fleet management platforms.",
    image: "/images/fleets-and-transport-partners/supported-dispatch-tech.png",
    badge: "MARKET DEPENDENT",
  },
  {
    title: "Managed Fleet Tools",
    description:
      "Use Zoiko's fleet console for drivers, vehicles, jobs, and compliance management.",
    image: "/images/fleets-and-transport-partners/managed-fleet-tools.png",
    badge: "MARKET DEPENDENT",
  },
  {
    title: "Hybrid Partnership Setup",
    description:
      "Combination of managed tools and custom integration for specific workflows.",
    image: "/images/fleets-and-transport-partners/hybrid-partnership-setup.png",
    badge: "MARKET DEPENDENT",
  },
];

export function ChooseConnectionModelSection() {
  return (
    <section className="bg-zinc-50/50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <h2 className="text-3xl  font-heading font-bold text-zinc-900 sm:text-4xl">
            Choose the connection model that fits your operations
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base text-zinc-600 sm:text-lg">
            Different technical integration options available depending on your existing
            infrastructure and market.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-2">
          {MODELS.map((item, idx) => (
            <ScrollReveal key={item.title} delay={idx * 0.1}>
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
                <div>
                  <div className="overflow-hidden rounded-2xl bg-zinc-100">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={502}
                      height={160}
                      className="h-44 w-full rounded-2xl object-cover sm:h-48"
                      priority={idx < 2}
                    />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-zinc-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {item.description}
                  </p>
                </div>
                <div className="mt-6">
                  <span className="inline-flex rounded-xl border border-[#E1AD01] bg-[#FEEAA1] px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#FF9F1C]">
                    {item.badge}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
