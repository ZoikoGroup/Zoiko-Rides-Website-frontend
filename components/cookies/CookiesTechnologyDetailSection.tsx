"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const DETAIL_FIELDS = [
  "Public name",
  "Technology type",
  "Purpose",
  "Provider / party",
  "Domain / storage scope",
  "Duration",
  "Activation condition",
  "Control state",
];

export function CookiesTechnologyDetailSection() {
  return (
    <section className="bg-[#F5F4F1] border-b border-stone-200 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl">
            <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
              Technology detail
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-10">
              What a detail record looks like
            </h2>
            <p className="mt-3 text-base text-gray-600 font-['Inter'] leading-6">
              Selecting a row above opens a record like this — shown here as a structural example only.
            </p>
          </div>
        </ScrollReveal>

        {/* Detail Record Box */}
        <ScrollReveal delay={0.1}>
          <div className="mt-8 max-w-2xl rounded-2xl bg-white border border-stone-200 p-6 shadow-sm divide-y divide-stone-200">
            {DETAIL_FIELDS.map((field) => (
              <div key={field} className="py-3 flex justify-between items-center text-sm font-['Inter']">
                <span className="text-gray-500 font-normal">{field}</span>
                <span className="text-zinc-900 font-semibold">—</span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
