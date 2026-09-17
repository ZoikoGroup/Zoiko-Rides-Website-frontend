"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const SOURCES_AND_USE_ITEMS = [
  {
    title: "Where it comes from",
    description:
      "Directly from you, your device or app usage, your trips and transactions, drivers or business customers you interact with, approved partners and service providers, and approved public or regulatory sources.",
  },
  {
    title: "Why we use it",
    description:
      "Primarily to deliver the service, maintain safety and security, meet legal and regulatory obligations, and improve the platform — plus marketing communications only where you've approved them. We don't use all data for every purpose, and consent isn't the basis for everything we do.",
  },
];

export function PrivacySourcesAndUseSection() {
  return (
    <section id="sources-use" className="bg-white border-b border-stone-200 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-start gap-8">
        <ScrollReveal>
          <div className="max-w-3xl">
            <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
              Sources &amp; use
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-zinc-900 font-['Space_Grotesk'] leading-tight">
              Where this data comes from, and why we use it
            </h2>
          </div>
        </ScrollReveal>

        <div className="w-full max-w-4xl flex flex-col divide-y divide-stone-200/80">
          {SOURCES_AND_USE_ITEMS.map((item, idx) => (
            <ScrollReveal key={item.title} delay={idx * 0.06}>
              <div className="py-6 first:pt-0 last:pb-0">
                <h3 className="text-base sm:text-lg font-bold text-zinc-900 font-['Space_Grotesk']">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-stone-500 font-['Inter'] leading-relaxed max-w-3xl">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
