"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const LOCATION_ITEMS = [
  {
    title: "Active trip",
    description:
      "Used for pickup accuracy, ETA, safety features, trip evidence, and fare validation — for the purposes this notice approves.",
  },
  {
    title: "Historical routes",
    description:
      "Retained or used only as our approved retention policy sets out — not indefinitely by default.",
  },
  {
    title: "Device controls",
    description:
      "Location permissions are managed in your device or app settings, not on this page.",
  },
];

export function PrivacyLocationMobilitySection() {
  return (
    <section id="location" className="bg-[#f8f7f5] border-b border-stone-200 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-start gap-8">
        <ScrollReveal>
          <div className="max-w-3xl">
            <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
              Location
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-zinc-900 font-['Space_Grotesk'] leading-tight">
              Location &amp; mobility privacy
            </h2>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="w-full max-w-3xl">
          <div className="bg-white rounded-2xl border border-stone-200/90 shadow-[0_1px_3px_rgba(0,0,0,0.02)] divide-y divide-stone-200/80 overflow-hidden">
            {LOCATION_ITEMS.map((item) => (
              <div
                key={item.title}
                className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-6"
              >
                <div className="w-40 shrink-0 text-xs sm:text-sm font-bold text-zinc-900 font-['Space_Grotesk']">
                  {item.title}
                </div>
                <div className="flex-1 text-xs sm:text-sm text-stone-600 font-['Inter'] leading-relaxed">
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
