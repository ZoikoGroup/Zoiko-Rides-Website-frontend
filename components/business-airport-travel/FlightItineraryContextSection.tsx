"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const statusItems = [
  {
    title: "Not used",
    description: "No itinerary context is linked to this trip.",
    dotColor: "bg-[#6B7C93]",
  },
  {
    title: "Consent required",
    description: "Linking needs explicit traveler or arranger consent.",
    dotColor: "bg-[#6366F1]",
  },
  {
    title: "Linked / current",
    description: "Source and freshness are current for this trip.",
    dotColor: "bg-[#10B981]",
  },
  {
    title: "Delayed / early / changed",
    description: "Provider reports a schedule change — booking is unaffected.",
    dotColor: "bg-[#F59E0B]",
  },
  {
    title: "Canceled",
    description: "Flight canceled per provider — your booking is not silently canceled.",
    dotColor: "bg-[#EF4444]",
  },
  {
    title: "Stale",
    description: "Data is older than trusted — falls back to requested time.",
    dotColor: "bg-[#64748B]",
  },
  {
    title: "Unavailable",
    description: "Provider can't be reached right now.",
    dotColor: "bg-[#93C5FD]",
  },
  {
    title: "Disconnected",
    description: "Itinerary link was removed or expired.",
    dotColor: "bg-[#334155]",
  },
];

export default function FlightItineraryContextSection() {
  return (
    <section className="w-full bg-[#F5F4F1] py-16 sm:py-20 lg:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col gap-8 px-6 sm:px-10 lg:px-16 xl:px-28">
        {/* Header Section */}
        <div className="flex max-w-[850px] flex-col items-start gap-3">
          <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-tight text-blue-600">
            FLIGHT &amp; ITINERARY CONTEXT
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
            Optional, consented, purpose-bound
          </h2>
          <p className="font-['Inter'] text-sm leading-relaxed text-slate-500 sm:text-base">
            Linking flight context never changes your booking automatically — it only informs assurance.
          </p>
        </div>

        {/* 8 Status Cards Grid (2 rows of 4 on desktop) */}
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statusItems.map((item, index) => (
            <div
              key={index}
              className="flex min-h-[96px] flex-col justify-start rounded-xl border border-slate-200/90 bg-[#FBFBFC] p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow"
            >
              <div className="flex items-center gap-2">
                <span className={`h-2 w-2 shrink-0 rounded-full ${item.dotColor}`} />
                <h3 className="font-['Space_Grotesk'] text-xs font-bold text-gray-900">
                  {item.title}
                </h3>
              </div>
              <p className="mt-2 font-['Inter'] text-xs leading-5 text-slate-500">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Disclaimer Notice */}
        <div className="flex items-start gap-2 pt-1 sm:items-center">
          <span className="mt-1 h-2 w-2 shrink-0 rounded-[2px] bg-[#F97316] sm:mt-0" />
          <p className="font-['Inter'] text-xs font-normal leading-5 text-slate-500">
            We never claim universal real-time flight tracking — when a provider is unavailable or stale, pickup falls back to the booked requested time with explicit instructions.
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}
