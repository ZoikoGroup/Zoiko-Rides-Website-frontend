"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const APPLICABILITY_ITEMS = [
  {
    title: "Surface",
    description: "Website, app, or a specific domain/service — shown for the scope this version covers.",
  },
  {
    title: "Market",
    description: "Only the markets and jurisdictions this version is approved for.",
  },
  {
    title: "Public vs signed-in",
    description: "Some technologies may only apply once you're signed in — this is called out where relevant, not assumed.",
  },
  {
    title: "Browser vs app",
    description: "Web cookies and mobile app technologies are different mechanisms and aren't treated as interchangeable.",
  },
  {
    title: "Role scope",
    description: "Rider, driver, fleet, or business experiences may differ — shown only where a specific scope is approved.",
  },
];

export function CookiesApplicabilitySection() {
  return (
    <section className="bg-white border-b border-stone-200 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl">
            <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
              Applicability
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-10">
              Where this notice applies
            </h2>
            <p className="mt-3 text-base text-gray-600 font-['Inter'] leading-6">
              Not every Zoiko Rides surface uses the same technologies — scope is shown explicitly rather than assumed.
            </p>
          </div>
        </ScrollReveal>

        {/* Stacked Table / Card */}
        <ScrollReveal delay={0.1}>
          <div className="mt-8 max-w-3xl rounded-xl bg-white border border-stone-200 divide-y divide-stone-200 shadow-sm overflow-hidden">
            {APPLICABILITY_ITEMS.map((item) => (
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
