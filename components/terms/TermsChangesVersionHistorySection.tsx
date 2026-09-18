"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const VERSION_ITEMS = [
  {
    title: "Current version",
    description:
      "In effect now for this scope. This is what governs your use of the service today.",
    isCurrent: true,
  },
  {
    title: "Change summary",
    description:
      "Where available, a plain-language summary links to exactly what changed — it never replaces the operative text.",
    isCurrent: false,
  },
  {
    title: "Historical versions",
    description:
      "Preserved and clearly marked as superseded — never mistakable for the current Terms.",
    isCurrent: false,
  },
];

export function TermsChangesVersionHistorySection() {
  return (
    <section id="changes-history" className="bg-white border-b border-stone-200 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-10">
              Changes &amp; version history
            </h2>
            <p className="mt-3 text-base text-gray-600 font-['Inter'] leading-6">
              There&apos;s exactly one current version in effect for each applicable scope at a time.
            </p>
          </div>
        </ScrollReveal>

        {/* Evolution List */}
        <ScrollReveal delay={0.1}>
          <div className="mt-8 max-w-3xl divide-y divide-stone-200">
            {VERSION_ITEMS.map((item) => (
              <div key={item.title} className="py-4 flex items-start gap-4">
                <div className="mt-1.5 flex items-center justify-center shrink-0">
                  <div
                    className={`size-2.5 rounded-full ${
                      item.isCurrent ? "bg-blue-600 ring-4 ring-blue-100" : "bg-stone-300"
                    }`}
                  />
                </div>
                <div>
                  <div className="text-sm font-bold text-zinc-900 font-['Inter'] leading-6">
                    {item.title}
                  </div>
                  <div className="text-xs text-gray-600 font-['Inter'] leading-5">
                    {item.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
