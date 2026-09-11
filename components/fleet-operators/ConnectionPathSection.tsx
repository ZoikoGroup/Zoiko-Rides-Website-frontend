"use client";

import { AlertTriangle } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const CONNECTION_MODELS = [
  {
    title: "API Federated",
    description:
      "Direct system integration using approved APIs and webhooks for data exchange and assignment flow.",
    disclaimer: "Availability varies by market and operator qualification.",
  },
  {
    title: "Connector Federated",
    description:
      "Zoiko connector normalizes your approved dispatch platform into the canonical mobility contract.",
    disclaimer: "Availability varies by market and operator qualification.",
  },
  {
    title: "Zoiko Managed",
    description:
      "Managed Fleet Console and driver app support operations, capacity, jobs, compliance and quality workflows.",
    disclaimer: "Availability varies by market and operator qualification.",
  },
];

export function ConnectionPathSection() {
  return (
    <section className="bg-white py-16 sm:py-20 overflow-hidden border-t border-[#F1F5F9]">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="mx-auto max-w-6xl flex flex-col justify-start items-center gap-8">
          {/* Header */}
          <ScrollReveal className="text-center max-w-[840px]">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#0F172A] leading-tight">
              Choose how to understand your connection path
            </h2>
            <p className="mt-4 text-base sm:text-lg font-normal text-[#64748B] font-sans leading-relaxed">
              Three source-backed models explain how fleet operators may integrate with Zoiko Rides.
              Availability depends on your market and operating model.
            </p>
          </ScrollReveal>

          {/* 3 Model Cards */}
          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-4">
            {CONNECTION_MODELS.map((model, index) => (
              <ScrollReveal
                key={model.title}
                delay={index * 0.1}
                className="h-full"
              >
                <div className="h-full bg-white rounded-3xl p-8 outline outline-1 outline-offset-[-1px] outline-[#E2E8F0] hover:outline-[#CBD5E1] transition-all duration-200 shadow-sm flex flex-col justify-between gap-6">
                  <div className="flex flex-col gap-4">
                    <h3 className="text-xl font-bold font-heading text-[#0F172A]">
                      {model.title}
                    </h3>
                    <p className="text-sm font-normal text-[#64748B] font-sans leading-relaxed">
                      {model.description}
                    </p>
                  </div>

                  <div className="flex items-start gap-2 text-xs sm:text-sm font-normal text-[#F4581E] font-sans pt-2 border-t border-[#F1F5F9]">
                    <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>{model.disclaimer}</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
