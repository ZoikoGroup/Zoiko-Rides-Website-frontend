"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const journeySteps = [
  {
    role: "ARRANGER",
    step: "1",
    title: "Arrange",
    description: "Authorized user starts a guest ride.",
    badgeBg: "bg-blue-50 text-blue-600",
  },
  {
    role: "ARRANGER",
    step: "2",
    title: "Add guest",
    description: "Minimum guest details entered.",
    badgeBg: "bg-blue-50 text-blue-600",
  },
  {
    role: "ARRANGER",
    step: "3",
    title: "Add trip",
    description: "Pickup, destination, timing set.",
    badgeBg: "bg-blue-50 text-blue-600",
  },
  {
    role: "SYSTEM",
    step: "4",
    title: "Check policy",
    description: "Organization rules evaluated first.",
    badgeBg: "bg-slate-100 text-slate-600",
  },
  {
    role: "ARRANGER",
    step: "5",
    title: "Review price / payer",
    description: "Current quote and cost attribution.",
    badgeBg: "bg-blue-50 text-blue-600",
  },
  {
    role: "ARRANGER",
    step: "6",
    title: "Confirm booking",
    description: "The canonical transportation promise.",
    badgeBg: "bg-blue-50 text-blue-600",
  },
  {
    role: "SYSTEM",
    step: "7",
    title: "Inform guest",
    description: "Sent through the configured channel.",
    badgeBg: "bg-slate-100 text-slate-600",
  },
  {
    role: "GUEST",
    step: "8",
    title: "Travel",
    description: "Pickup, trip, and safety access.",
    badgeBg: "bg-orange-50 text-orange-600",
  },
  {
    role: "SYSTEM",
    step: "9",
    title: "Complete",
    description: "Organization billing and reporting.",
    badgeBg: "bg-slate-100 text-slate-600",
  },
];

export default function GuestJourneyWorkflowSection() {
  return (
    <section id="journey" className="w-full scroll-mt-20 bg-white py-16 sm:py-20 md:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col gap-10 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[850px] flex-col items-start gap-3">
          <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-slate-500">
            THE JOURNEY
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-gray-900 sm:text-4xl">
            Arranger actions, guest experience
          </h2>
          <p className="font-sans text-base leading-relaxed text-slate-600 sm:text-lg">
            Role ownership stays visible at every stage — organization, role and market scope resolve before anything state-changing happens.
          </p>
        </div>

        {/* 9 Step Workflow Grid */}
        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {journeySteps.map((item, index) => (
            <div
              key={index}
              className="flex flex-col justify-start rounded-2xl border border-slate-200 bg-slate-50/60 p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-md"
            >
              <div className="flex flex-col gap-5 items-start justify-start">
                <span className={`rounded-full  px-3 py-1 font-['Space_Grotesk'] text-[10px] font-bold uppercase tracking-wider ${item.badgeBg}`}>
                  {item.role}
                </span>

                <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-blue-600 font-['Space_Grotesk'] text-xs font-bold text-white shadow-xs">
                  {item.step}
                </div>
              </div>

              <h3 className="mt-4 font-['Space_Grotesk'] text-base font-bold text-gray-900">
                {item.title}
              </h3>

              <p className="mt-1 font-sans text-xs leading-relaxed text-slate-500 sm:text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
