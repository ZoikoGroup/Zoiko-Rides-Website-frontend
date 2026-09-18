"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const CATEGORY_CARDS = [
  {
    title: "Category — pending publication",
    description: "Plain-language purpose description will appear here once approved.",
    badge: "Required / Optional — TBD",
  },
  {
    title: "Category — pending publication",
    description: "Linked technologies and control state populate from the registry.",
    badge: "Required / Optional — TBD",
  },
  {
    title: "Category — pending publication",
    description: "Each category links out to Privacy for the related personal-data detail.",
    badge: "Required / Optional — TBD",
  },
];

export function CookiesPurposeCategorySection() {
  return (
    <section className="bg-stone-100 border-b border-stone-200 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-4xl">
            <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
              Purpose &amp; category
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-10">
              How technologies are grouped
            </h2>
            <p className="mt-3 text-base text-gray-600 font-['Inter'] leading-6">
              Categories reflect only what&apos;s published in the approved technology registry for this scope — we don&apos;t default to generic labels like &quot;Analytics&quot; or &quot;Marketing&quot; unless a category has actually been approved.
            </p>
          </div>
        </ScrollReveal>

        {/* 3 Category Cards */}
        <ScrollReveal delay={0.1}>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            {CATEGORY_CARDS.map((card, index) => (
              <div
                key={index}
                className="flex flex-col justify-between rounded-2xl bg-white p-5 border border-stone-200 shadow-sm"
              >
                <div>
                  <div className="text-sm font-bold text-zinc-900 font-['Inter'] leading-6">
                    {card.title}
                  </div>
                  <p className="mt-1 text-xs font-normal text-gray-600 font-['Inter'] leading-5">
                    {card.description}
                  </p>
                </div>
                <div className="mt-4">
                  <span className="inline-flex rounded-full border border-stone-200 bg-white px-2.5 py-1 text-xs font-semibold text-gray-500 font-['Inter']">
                    {card.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
