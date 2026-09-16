"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface StageCard {
  step: number;
  title: string;
  description: string;
  href: string;
}

const stages: StageCard[] = [
  {
    step: 1,
    title: "Before your ride",
    description: "Booking context, assistance requirements and where safety tools live.",
    href: "#before-pickup",
  },
  {
    step: 2,
    title: "At pickup",
    description: "Confirming your current assigned driver and vehicle identity.",
    href: "#before-pickup",
  },
  {
    step: 3,
    title: "During your ride",
    description: "Dedicated safety action, trip sharing and communication context.",
    href: "#during-ride",
  },
  {
    step: 4,
    title: "After a serious incident",
    description: "The Safety Case, evidence handling and distinct support paths.",
    href: "#three-domains",
  },
];

export default function FourStagesSafetyJourneySection() {
  return (
    <section className="w-full bg-slate-50 py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-start gap-10 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col items-start gap-3">
          <span className="font-['Space_Grotesk'] text-xs font-semibold tracking-wider text-blue-600 uppercase">
            YOUR SAFETY JOURNEY
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-gray-900 sm:text-4xl md:text-[40px]">
            Four stages, one consistent approach
          </h2>
          <p className="max-w-[700px] font-sans text-base font-normal leading-relaxed text-slate-600">
            Each stage below explains what&apos;s available and where — this page is informational, not the live safety action itself.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stages.map((stage) => (
            <div
              key={stage.step}
              className="flex min-h-[220px] flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <div>
                {/* Step Badge */}
                <div className="flex h-7 w-7 items-center justify-center rounded-2xl bg-indigo-50 font-sans text-xs font-bold text-blue-600">
                  {stage.step}
                </div>

                {/* Title */}
                <h3 className="mt-4 font-['Space_Grotesk'] text-base font-bold text-gray-900">
                  {stage.title}
                </h3>

                {/* Description */}
                <p className="mt-2 font-sans text-xs text-slate-600 leading-relaxed">
                  {stage.description}
                </p>
              </div>

              {/* Link */}
              <Link
                href={stage.href}
                className="mt-4 inline-flex items-center font-sans text-xs font-semibold text-blue-600 transition-colors hover:text-blue-700"
              >
                Learn more →
              </Link>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
