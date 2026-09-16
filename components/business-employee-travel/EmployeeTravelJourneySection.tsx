"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface JourneyStep {
  stepNumber: number;
  badge: string;
  badgeStyle: "gray" | "emerald";
  title: string;
  description: string;
}

const steps: JourneyStep[] = [
  {
    stepNumber: 1,
    badge: "ORGANIZATION",
    badgeStyle: "gray",
    title: "Organization configuration",
    description: "Roles, policy and cost structure are set up.",
  },
  {
    stepNumber: 2,
    badge: "EMPLOYEE / ADMIN",
    badgeStyle: "emerald",
    title: "Eligible ride request",
    description: "Where enabled, a traveler or delegate requests a ride.",
  },
  {
    stepNumber: 3,
    badge: "SYSTEM",
    badgeStyle: "gray",
    title: "Governed trip",
    description: "Policy, assignment and safety access apply.",
  },
  {
    stepNumber: 4,
    badge: "SYSTEM",
    badgeStyle: "gray",
    title: "Trip / financial record",
    description: "Completion creates the evidence-first record.",
  },
];

export default function EmployeeTravelJourneySection() {
  return (
    <section id="journey" className="w-full bg-[#F5F4F1] py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-start gap-8 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col items-start gap-3">
          <span className="font-['Space_Grotesk'] text-xs font-semibold tracking-wider text-zinc-500 uppercase">
            THE JOURNEY
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl md:text-[40px]">
            From configuration to financial record
          </h2>
          <p className="max-w-[700px] font-sans text-base font-normal leading-7 text-zinc-600">
            The public page explains capability. Authenticated surfaces create actual booking state — not this page.
          </p>
        </div>

        {/* 4 Cards */}
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.stepNumber}
              className="flex min-h-[180px] flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <div>
                {/* Badge & Number */}
                <div className="flex flex-col items-start">
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-sans text-[10px] font-bold tracking-tight ${
                      step.badgeStyle === "emerald"
                        ? "bg-emerald-50 text-blue-600"
                        : "bg-gray-200 text-zinc-600"
                    }`}
                  >
                    {step.badge}
                  </span>
                  <span className="flex mt-3 h-6 w-6 items-center justify-center rounded-xl bg-blue-600 font-sans text-xs font-bold text-white shadow-sm">
                    {step.stepNumber}
                  </span>
                </div>

                {/* Title */}
                <h3 className="mt-4 font-sans text-sm font-bold text-zinc-900">
                  {step.title}
                </h3>
              </div>

              {/* Description */}
              <p className="mb-2 font-sans text-xs text-zinc-600 leading-5">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
