"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const disruptionCards = [
  {
    badge: "Delayed",
    title: "Flight delayed",
    booking: "unchanged",
    nextAction: "review updated pickup timing",
  },
  {
    badge: "Early",
    title: "Flight arrived early",
    booking: "unchanged",
    nextAction: "confirm or adjust pickup time",
  },
  {
    badge: "Canceled",
    title: "Flight canceled",
    booking: "not auto-canceled",
    nextAction: "change or cancel your ride manually",
  },
  {
    badge: "Terminal change",
    title: "Terminal changed",
    booking: "unchanged",
    nextAction: "pickup instructions refresh",
  },
  {
    badge: "Provider unavailable",
    title: "Flight data unavailable",
    booking: "unchanged",
    nextAction: "falls back to requested time",
  },
  {
    badge: "Reassigned",
    title: "Driver reassigned",
    booking: "unchanged",
    nextAction: "stale driver info suppressed immediately",
  },
];

export default function DisruptionsAndRecoverySection() {
  return (
    <section className="w-full bg-[#F5F4F1] py-16 sm:py-20 md:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col gap-10 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[800px] flex-col items-start gap-3">
          <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-blue-600">
            DISRUPTIONS &amp; RECOVERY
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-gray-900 sm:text-4xl">
            What happens when a flight changes
          </h2>
          <p className="font-sans text-base leading-relaxed text-slate-600 sm:text-lg">
            Every disruption state shows what changed, what we know, and the next allowed action — never a silent booking change.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {disruptionCards.map((card, index) => (
            <div
              key={index}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <div>
                <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 font-['Space_Grotesk'] text-xs font-bold text-slate-700">
                  {card.badge}
                </span>

                <h3 className="mt-3 font-['Space_Grotesk'] text-base font-bold text-gray-900">
                  {card.title}
                </h3>
              </div>

              <div className="mt-5 flex flex-col divide-y divide-gray-100 font-sans text-xs sm:text-sm">
                <div className="py-2 flex items-center gap-1.5">
                  <span className="font-semibold text-gray-900">Booking:</span>
                  <span className="text-slate-600">{card.booking}</span>
                </div>
                <div className="pt-2 flex items-start gap-1.5">
                  <span className="shrink-0 font-semibold text-gray-900">Next action:</span>
                  <span className="text-slate-600">{card.nextAction}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
