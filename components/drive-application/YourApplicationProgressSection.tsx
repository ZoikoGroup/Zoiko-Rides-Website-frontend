"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const APPLICATION_STEPS = [
  {
    title: "Identity Information",
    statusText: "✓ Completed",
    statusStyle: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Identity Verification",
    statusText: "Pending",
    statusStyle: "bg-amber-100 text-amber-800",
  },
  {
    title: "License & Compliance Evidence",
    statusText: "Next Step",
    statusStyle: "bg-amber-100 text-amber-800 font-semibold",
  },
  {
    title: "Vehicle Information",
    statusText: "Not Started",
    statusStyle: "bg-amber-100 text-amber-800",
  },
  {
    title: "Review & Submit",
    statusText: "Locked",
    statusStyle: "bg-amber-100 text-amber-800",
  },
];

export function YourApplicationProgressSection() {
  return (
    <section id="application-progress" className="bg-[#F8FAFC] py-16 sm:py-24 overflow-hidden border-b border-stone-200/60">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col items-center gap-10">
        {/* Header */}
        <ScrollReveal className="flex flex-col items-center text-center gap-2">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-zinc-900 leading-tight">
            Your Application
          </h2>
          <p className="text-slate-600 text-base sm:text-lg font-normal font-sans">
            You&apos;re 25% complete. Continue where you left off.
          </p>
        </ScrollReveal>

        {/* Progress Container */}
        <ScrollReveal delay={0.08} className="w-full max-w-[900px] flex flex-col gap-6">
          {/* Progress Bar Header & Track */}
          <div className="flex flex-col gap-2.5">
            <div className="flex justify-between items-center text-sm font-semibold font-sans text-slate-700">
              <span>Application Progress</span>
              <span>Step 3 of 12</span>
            </div>

            <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
              <div className="w-1/4 h-full bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full" />
            </div>
          </div>

          {/* 5 Step Rows */}
          <div className="flex flex-col gap-3.5 pt-2">
            {APPLICATION_STEPS.map((step) => (
              <div
                key={step.title}
                className="px-6 sm:px-8 py-5 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-200 shadow-2xs flex items-center justify-between gap-4"
              >
                <span className="text-zinc-900 text-base sm:text-lg font-semibold font-heading">
                  {step.title}
                </span>

                <span
                  className={`px-4 py-1.5 rounded-lg text-sm font-sans font-medium text-center shrink-0 ${step.statusStyle}`}
                >
                  {step.statusText}
                </span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
