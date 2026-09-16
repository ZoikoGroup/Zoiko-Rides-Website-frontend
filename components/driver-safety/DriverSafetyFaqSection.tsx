"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "How does urgent help actually work?",
    answer:
      "Driver Safety / SOS is reachable directly from an active trip. Activating it attaches approved trip and location context automatically, and shows acknowledgment only once the backend has confirmed it.",
  },
  {
    question: "What context can SOS attach?",
    answer:
      "Approved trip, party, vehicle, last-known location, and communications context where available — so a driver doesn't have to retype details under stress.",
  },
  {
    question: "Can a signal automatically deactivate a driver?",
    answer:
      "No. Signals are triage inputs for human review. Consequential restrictions require a stated decision basis, human review and an approved appeal path where eligible.",
  },
  {
    question: "How do appeals work?",
    answer:
      "An eligible appeal links back to the underlying decision and its evidence. Appeal timelines and outcomes are policy- and market-specific.",
  },
  {
    question: "What belongs in non-emergency support instead?",
    answer:
      "Ordinary trip issues, earnings/payout questions and account access go through Report an issue, financial resources or account support — SOS stays reserved for urgent safety.",
  },
];

export default function DriverSafetyFaqSection() {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const toggleIndex = (index: number) => {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <section className="relative w-full bg-white py-20 sm:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1030px] flex-col items-center gap-12 px-6 sm:px-10">
        {/* Centered Header */}
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="font-sans text-xs font-semibold uppercase tracking-wider text-blue-600">
            Questions
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Frequently asked
          </h2>
        </div>

        {/* Accordion List */}
        <div className="w-full divide-y divide-stone-200 border-t border-b border-stone-200">
          {faqs.map((faq, index) => {
            const isOpen = openIndices.includes(index);
            return (
              <div key={index} className="py-5">
                <button
                  onClick={() => toggleIndex(index)}
                  className="flex w-full items-center justify-between gap-4 text-left transition-colors focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-sans text-base font-semibold text-zinc-900 sm:text-lg">
                    {faq.question}
                  </span>
                  <span className="flex size-8 flex-shrink-0 items-center justify-center rounded-full bg-indigo-50 text-blue-600 transition-transform">
                    {isOpen ? (
                      <Minus className="size-4" />
                    ) : (
                      <Plus className="size-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="mt-3 max-w-[840px] pr-8 animate-in fade-in-50 duration-200">
                    <p className="font-sans text-sm leading-relaxed text-gray-600 sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </ScrollReveal>
    </section>
  );
}
