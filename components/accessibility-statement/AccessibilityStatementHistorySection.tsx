"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const HISTORY_ITEMS = [
  {
    dotClass: "bg-blue-600",
    title: "Current version",
    description: "In effect now for this scope.",
  },
  {
    dotClass: "bg-stone-300",
    title: "Material changes",
    description:
      "Where a change affects an accessibility or conformance claim, it's logged here — never silently rewritten.",
  },
  {
    dotClass: "bg-stone-300",
    title: "Superseded versions",
    description: "Preserved and clearly marked as no longer current.",
  },
];

export function AccessibilityStatementHistorySection() {
  return (
    <section className="w-full bg-white border-b border-stone-200 py-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="w-full max-w-[1160px] flex flex-col justify-start items-start gap-6">
          <ScrollReveal>
            <div className="w-full max-w-[760px] flex flex-col justify-start items-start gap-2.5">
              <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
                Statement history
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-tight sm:leading-10">
                Versions &amp; corrections
              </h2>
            </div>
          </ScrollReveal>

          {/* 3-Row Card with colored indicators */}
          <ScrollReveal delay={0.08} className="w-full max-w-[700px]">
            <div className="bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300 overflow-hidden divide-y divide-stone-200 shadow-sm">
              {HISTORY_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="px-4 py-4 flex items-start gap-4"
                >
                  <div className="w-2.5 pt-1.5 flex justify-center shrink-0">
                    <div className={`size-2.5 rounded-full ${item.dotClass}`} />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <div className="text-zinc-900 text-sm font-bold font-['Inter'] leading-6">
                      {item.title}
                    </div>
                    <div className="text-gray-600 text-xs font-normal font-['Inter'] leading-5">
                      {item.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
