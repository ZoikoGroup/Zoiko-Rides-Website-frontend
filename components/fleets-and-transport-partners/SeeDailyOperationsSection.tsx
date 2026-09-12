"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const DAILY_OPS_CARDS = [
  {
    title: "People",
    description: "Driver onboarding, certification, and management",
    image: "/images/fleets-and-transport-partners/daily-ops-people.png",
  },
  {
    title: "Vehicles",
    description: "Vehicle registration, compliance, and status",
    image: "/images/fleets-and-transport-partners/daily-ops-vehicles.png",
  },
  {
    title: "Capacity",
    description: "Available drivers and vehicles by service type",
    image: "/images/fleets-and-transport-partners/daily-ops-capacity.png",
  },
  {
    title: "Jobs",
    description: "Trip offers, assignments, and trip history",
    image: "/images/fleets-and-transport-partners/daily-ops-jobs.png",
  },
  {
    title: "Finance",
    description: "Earnings, settlements, and payment details",
    image: "/images/fleets-and-transport-partners/daily-ops-finance.png",
  },
  {
    title: "Quality",
    description: "Performance metrics and compliance status",
    image: "/images/fleets-and-transport-partners/daily-ops-quality.png",
  },
];

export function SeeDailyOperationsSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <h2 className="text-3xl font-heading font-bold text-zinc-900 sm:text-4xl">
            See how partners manage daily operations
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base text-zinc-600 sm:text-lg">
            Managed fleet partners use the Zoiko operations console to manage drivers, vehicles,
            jobs, capacity, and compliance.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DAILY_OPS_CARDS.map((card, idx) => (
            <ScrollReveal key={card.title} delay={idx * 0.08}>
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50/80 p-6 text-center shadow-sm transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-md">
                <div>
                  <div className="overflow-hidden rounded-2xl bg-zinc-200">
                    <Image
                      src={card.image}
                      alt={card.title}
                      width={320}
                      height={110}
                      className="h-28 w-full rounded-2xl object-cover"
                    />
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-zinc-900">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600">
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
