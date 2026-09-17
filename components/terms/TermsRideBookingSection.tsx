"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const BOOKING_ITEMS = [
  {
    title: "Booking",
    description:
      "A confirmed booking or quote establishes the commercial basis and applicable policy — not a guarantee of a specific service level.",
  },
  {
    title: "Who provides the ride",
    description:
      "Rides may be fulfilled through different approved supply arrangements; this doesn't make every driver or fleet a Zoiko employee or agent.",
  },
  {
    title: "Availability",
    description:
      "Availability is separate from the booking promise and depends on live conditions — no universal geographic or time guarantee is made.",
  },
];

export function TermsRideBookingSection() {
  return (
    <section className="bg-white border-b border-stone-200 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-10">
              Ride request, booking &amp; service relationship
            </h2>
            <p className="mt-3 text-base text-gray-600 font-['Inter'] leading-6">
              A booking is the commercial promise; assignment is the attempt to fulfil it; the trip is what actually happens. The Terms describe the contract — not a guarantee of fulfilment.
            </p>
          </div>
        </ScrollReveal>

        {/* Stacked Card */}
        <ScrollReveal delay={0.1}>
          <div className="mt-8 max-w-3xl rounded-xl bg-neutral-50 border border-stone-200 divide-y divide-stone-200 shadow-sm overflow-hidden">
            {BOOKING_ITEMS.map((item) => (
              <div key={item.title} className="p-4 sm:px-6 sm:py-4">
                <div className="text-xs font-semibold text-zinc-900 font-['Inter'] leading-5">
                  {item.title}
                </div>
                <div className="mt-1 text-sm text-gray-600 font-['Inter'] leading-5">
                  {item.description}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
