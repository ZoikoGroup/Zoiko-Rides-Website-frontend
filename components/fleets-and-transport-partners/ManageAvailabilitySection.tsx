"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const AVAILABILITY_CARDS = [
  {
    title: "Driver Availability",
    description: "Manage which drivers are available for assignment",
    image: "/images/fleets-and-transport-partners/driver-availability.png",
  },
  {
    title: "Capacity Commitments",
    description: "Declare available drivers and vehicles for service types",
    image: "/images/fleets-and-transport-partners/capacity-commitments.png",
  },
  {
    title: "Job & Offer Workflow",
    description: "Receive and manage trip offers and assignments",
    image: "/images/fleets-and-transport-partners/job-offer-workflow.png",
  },
  {
    title: "Scheduled Transport Support",
    description: "Handle scheduled routes and recurring bookings",
    image: "/images/fleets-and-transport-partners/scheduled-transport-support.png",
  },
];

export function ManageAvailabilitySection() {
  return (
    <section id="qualify-market" className="bg-zinc-50/50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <h2 className="text-3xl font-bold font-heading  text-zinc-900 sm:text-4xl">
            Manage availability and operational capacity
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AVAILABILITY_CARDS.map((card, idx) => (
            <ScrollReveal key={card.title} delay={idx * 0.08}>
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
                <div>
                  <div className="overflow-hidden rounded-2xl bg-zinc-100">
                    <Image
                      src={card.image}
                      alt={card.title}
                      width={222}
                      height={108}
                      className="h-28 w-full rounded-2xl object-cover"
                    />
                  </div>
                  <h3 className="mt-5 text-center text-base font-semibold text-zinc-900">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-center text-xs leading-relaxed text-zinc-600">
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
