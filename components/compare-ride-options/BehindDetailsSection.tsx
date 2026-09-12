"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const DETAIL_ROWS = [
  {
    label: "Passenger price",
    value: "$18.40",
    isBold: true,
    isDark: true,
  },
  {
    label: "Quote status",
    value: "Current — reflects this trip right now",
    isDark: true,
  },
  {
    label: "Pickup timing",
    value: "Approx. 4 min",
    isDark: true,
  },
  {
    label: "Wheelchair accessibility",
    value: "Not applicable to this product",
    isDark: false,
  },
  {
    label: "Airport eligibility",
    value: "Check in booking flow",
    isDark: false,
  },
  {
    label: "Schedule support",
    value: "Available for this product",
    isDark: true,
  },
];

export function BehindDetailsSection() {
  return (
    <section className="bg-stone-100 py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-8">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col gap-2">
          <div className="text-zinc-500 text-xs font-semibold font-heading tracking-tight uppercase">
            DETAILS · STANDARD
          </div>
          <h2 className="text-zinc-900 text-3xl sm:text-4xl font-bold font-heading leading-tight">
            What&apos;s behind &quot;Details&quot;
          </h2>
          <p className="text-zinc-600 text-base font-normal font-sans">
            Every field uses explicit language — never a blank space where data is simply missing.
          </p>
        </ScrollReveal>

        {/* Details Table Card */}
        <ScrollReveal delay={0.1}>
          <div className="p-6 sm:p-8 bg-white rounded-[20px] outline outline-1 outline-offset-[-1px] outline-stone-200 shadow-sm flex flex-col divide-y divide-stone-200">
            {DETAIL_ROWS.map((row) => (
              <div
                key={row.label}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 first:pt-0 last:pb-0"
              >
                <span className="text-zinc-900 text-sm font-medium font-heading">
                  {row.label}
                </span>
                <span
                  className={`text-xs font-sans ${
                    row.isBold
                      ? "text-zinc-900 font-bold font-heading"
                      : row.isDark
                      ? "text-zinc-900 font-normal"
                      : "text-zinc-500 font-normal"
                  }`}
                >
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
