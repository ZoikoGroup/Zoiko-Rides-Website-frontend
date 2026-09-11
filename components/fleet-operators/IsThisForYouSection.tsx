"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const OPERATOR_TYPES = [
  {
    title: "Modern integrated operator",
    description: "Operator with modern dispatch systems and API capability.",
  },
  {
    title: "Operator using a common platform",
    description: "Fleet using standard dispatch vendor; integration via approved connector.",
  },
  {
    title: "Long-tail fleet",
    description: "Operator needing managed operating path support.",
  },
];

export function IsThisForYouSection() {
  return (
    <section className="bg-white py-16 sm:py-20 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="mx-auto max-w-[1160px] flex flex-col justify-start items-center gap-8">
          {/* Section Header */}
          <ScrollReveal className="text-center max-w-[800px]">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#0F172A] leading-tight">
              Is this for your operation?
            </h2>
            <p className="mt-4 text-base sm:text-lg font-normal text-[#64748B] font-sans leading-relaxed">
              Fleet operators across different operating models may participate through
              source-backed pathways. Qualification, market availability, and integration fit are
              confirmed during onboarding.
            </p>
          </ScrollReveal>

          {/* 3 Operator Persona Cards */}
          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-2">
            {OPERATOR_TYPES.map((card, index) => (
              <ScrollReveal
                key={card.title}
                delay={index * 0.1}
                className="h-full"
              >
                <div className="h-full bg-white rounded-3xl p-8 outline outline-1 outline-offset-[-1px] outline-[#E2E8F0] hover:outline-[#CBD5E1] transition-all duration-200 shadow-sm flex flex-col justify-start items-start gap-4">
                  <h3 className="text-xl font-bold font-heading text-[#0F172A] leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-sm font-normal text-[#64748B] font-sans leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
