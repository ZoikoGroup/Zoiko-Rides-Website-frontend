"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function CookiesAnalyticsAdvertisingSection() {
  return (
    <section className="bg-white border-b border-stone-200 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-4xl">
            <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
              Analytics &amp; advertising
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-10">
              Measurement and marketing, kept separate from the ride itself
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-8 space-y-6 max-w-4xl">
          <ScrollReveal delay={0.1}>
            <div>
              <h3 className="text-base font-semibold text-zinc-900 font-['Inter'] leading-6">
                Analytics
              </h3>
              <p className="mt-2 text-sm text-gray-600 font-['Inter'] leading-6">
                Any measurement technology is disclosed only from the approved registry above — we don&apos;t assume a specific analytics tool is in use. Analytics is kept independent from core booking, trip, and safety functionality, and simply viewing this policy never activates tracking.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div>
              <h3 className="text-base font-semibold text-zinc-900 font-['Inter'] leading-6">
                Advertising / marketing
              </h3>
              <p className="mt-2 text-sm text-gray-600 font-['Inter'] leading-6">
                We don&apos;t present this as a factual disclosure unless an approved advertising or marketing technology actually exists for this scope. As of this version, no such technology has been published to the registry.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
