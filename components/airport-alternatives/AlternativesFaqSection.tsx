"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FAQ_ITEMS = [
  {
    question: "Will choosing an alternative book or charge me?",
    answer:
      "No. Choosing an alternative only brings that option into your final review step. You will see an updated, upfront quote and full trip itinerary before confirming. No payment method is charged until you explicitly confirm the booking.",
  },
  {
    question: "Why can’t my original ride be confirmed?",
    answer:
      "Airport trip availability is affected by several live factors: local driver supply at that time window, high flight arrival volume, vehicle fleet readiness, and airport regulation compliance. When an exact match is unavailable, we surface the closest qualified alternatives.",
  },
  {
    question: "Will my accessibility needs ever be dropped to find a ride?",
    answer:
      "Never. Any accessibility criteria—including step-free entry, assistance animal accommodation, or wheelchair vehicle access—are strictly locked as non-negotiable must-haves. We never relax accessibility requirements to produce more results.",
  },
  {
    question: "How current are these results?",
    answer:
      "The options shown reflect live dispatch availability checked moments ago. You can use the 'Check again' button anytime to refresh driver availability across all supported airport terminal gates.",
  },
  {
    question: "What if my flight time changes?",
    answer:
      "If your incoming or outgoing flight schedule changes, you can widen your pickup time flexibility or update your flight details. Our system automatically checks terminal flight arrival feeds where available to adjust airport pickup coordination.",
  },
];

export function AlternativesFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24 border-b border-neutral-100">
      <div className="mx-auto max-w-[900px] px-6 sm:px-10">
        <ScrollReveal className="text-center mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#12131C] leading-tight tracking-tight">
            Frequently asked questions
          </h2>
        </ScrollReveal>

        <div className="flex flex-col gap-3.5">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <ScrollReveal key={item.question} delay={index * 0.05}>
                <div className="w-full bg-white rounded-2xl border border-neutral-200/90 shadow-2xs overflow-hidden transition-colors">
                  <button
                    type="button"
                    onClick={() => toggleAccordion(index)}
                    className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base sm:text-lg font-semibold font-heading text-neutral-900">
                      {item.question}
                    </span>
                    <div
                      className={`w-7 h-7 rounded-full bg-neutral-100 flex items-center justify-center shrink-0 text-neutral-600 transition-transform duration-200 ${
                        isOpen ? "rotate-180 bg-blue-50 text-[#2457FF]" : ""
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 border-t border-neutral-100 text-sm sm:text-base font-normal font-sans text-neutral-600 leading-relaxed">
                      <p className="pt-3.5">{item.answer}</p>
                    </div>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
