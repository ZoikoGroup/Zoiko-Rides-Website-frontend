"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const IP_LIABILITY_ITEMS = [
  {
    title: "Intellectual property",
    description:
      "Covers licensed use of the Zoiko Rides app and brand. Full ownership and trademark detail lives on the Intellectual property page.",
  },
  {
    title: "Disclaimers & liability",
    description:
      "This container holds the approved warranty and liability language for your market once published — not a generic template.",
  },
  {
    title: "Suspension & termination",
    description:
      "States the approved triggers, notice, and review rights for account suspension or termination.",
  },
  {
    title: "Disputes & governing law",
    description:
      "The applicable governing law and dispute-resolution clause for your scope — never inferred from your location alone.",
  },
];

export function TermsIpLiabilitySection() {
  return (
    <section className="bg-stone-100 border-b border-stone-200 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-4xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-10">
              Intellectual property, liability, termination &amp; disputes
            </h2>
            <p className="mt-3 text-base text-gray-600 font-['Inter'] leading-6">
              These sections hold approved Legal text once published for this scope. Here&apos;s what each one is for.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-8 space-y-6 max-w-3xl">
          {IP_LIABILITY_ITEMS.map((item, index) => (
            <ScrollReveal key={item.title} delay={index * 0.08}>
              <div className={index > 0 ? "pt-6 border-t border-stone-200" : ""}>
                <h3 className="text-lg font-bold text-zinc-900 font-['Inter'] leading-7">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-gray-600 font-['Inter'] leading-6">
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
