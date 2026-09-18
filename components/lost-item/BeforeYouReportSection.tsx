"use client";

import { Car, Clock, FileText, Shield, ShieldCheck } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const guidanceCards = [
  {
    title: "Pick the right ride",
    description:
      "If you know which trip it happened on, selecting it helps route your report faster — but it isn't required.",
    icon: <Clock className="h-4 w-4 text-blue-600" />,
  },
  {
    title: "Keep the description short",
    description:
      "A brief, distinguishing description is all that's needed — color, type, and any obvious markings.",
    icon: <FileText className="h-4 w-4 text-blue-600" />,
  },
  {
    title: "Protect sensitive information",
    description:
      "Leave out ID numbers, card details, and passwords — even if the lost item contained them.",
    icon: <Shield className="h-4 w-4 text-blue-600" />,
  },
];

export default function BeforeYouReportSection() {
  return (
    <section className="w-full bg-[#F5F4F1] py-16 sm:py-20 lg:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center gap-10 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[800px] flex-col items-center gap-3 text-center">
          <span className="font-['Inter'] text-xs font-semibold uppercase tracking-wide text-blue-600">
            Before you report
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl md:text-[40px]">
            A few things that make this go smoother
          </h2>
        </div>

        {/* 3 Guidance Cards Grid */}
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
          {guidanceCards.map((card, idx) => (
            <div
              key={idx}
              className="flex flex-col gap-3 rounded-2xl border border-stone-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-indigo-50">
                {card.icon}
              </div>

              <h3 className="pt-1 font-['Space_Grotesk'] text-base font-bold text-zinc-900 sm:text-lg">
                {card.title}
              </h3>

              <p className="font-['Inter'] text-sm font-normal leading-relaxed text-gray-600">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
