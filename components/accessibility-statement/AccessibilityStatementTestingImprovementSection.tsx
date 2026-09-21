"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const TESTING_ROWS = [
  {
    title: "Regression testing",
    desc: "Accessibility checks are part of our normal release process for shared design-system components.",
  },
  {
    title: "Issue review",
    desc: "Reported barriers are reviewed and factored into what gets fixed next.",
  },
  {
    title: "Release triggers",
    desc: "A material accessibility change to a surface triggers a review of this statement — not a silent, undocumented edit.",
  },
];

export function AccessibilityStatementTestingImprovementSection() {
  return (
    <section className="w-full bg-stone-100 border-b border-stone-200 py-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="w-full max-w-[1160px] flex flex-col justify-start items-start gap-7">
          <ScrollReveal>
            <div className="w-full max-w-[760px] flex flex-col justify-start items-start gap-3">
              <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
                Testing &amp; improvement
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-tight sm:leading-10">
                How this stays current
              </h2>
            </div>
          </ScrollReveal>

          {/* 3-Row White Card */}
          <ScrollReveal delay={0.08} className="w-full max-w-[760px]">
            <div className="bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-stone-200 overflow-hidden divide-y divide-stone-200 shadow-sm">
              {TESTING_ROWS.map((row) => (
                <div
                  key={row.title}
                  className="px-4 py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-start gap-1 sm:gap-6"
                >
                  <div className="w-full sm:w-52 lg:w-56 shrink-0 text-xs font-semibold text-zinc-900 font-['Inter'] leading-5">
                    {row.title}
                  </div>
                  <div className="flex-1 text-sm font-normal text-gray-600 font-['Inter'] leading-5">
                    {row.desc}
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
