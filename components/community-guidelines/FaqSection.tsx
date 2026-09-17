"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "Do the guidelines apply the same way everywhere?",
    answer:
      "No. Rules carry an explicit market and audience scope, and vary by location and role — nothing here is treated as universally applicable unless it's actually approved that way.",
  },
  {
    question: "Does a report automatically create a safety case?",
    answer:
      "No. Routine, non-emergency reports go through standard review — they aren't routed into the Safety Case process by default.",
  },
  {
    question: "Can a driver be permanently deactivated automatically?",
    answer:
      "No. Serious safety outcomes and permanent deactivation require human governance, not an autonomous AI decision.",
  },
  {
    question: "What's the difference between an interim action and a final outcome?",
    answer:
      "An interim action is a temporary measure while review is ongoing. It's always shown as distinct from a final outcome, which carries its own stated decision basis.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-white py-16 sm:py-[70px]">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-12 px-6 sm:px-10 lg:px-[140px]">
        <div className="flex max-w-[720px] flex-col items-start gap-3 text-left lg:items-center lg:text-center">
          <span className="font-['Inter'] text-[13px] font-semibold uppercase tracking-[0.78px] text-[#2457ff]">
            Questions
          </span>
          <h2 className="font-['Space_Grotesk'] text-[28px] font-bold leading-[32.2px] tracking-[-0.28px] text-[#12131c] lg:text-[40px] lg:leading-[46px] lg:tracking-[-0.4px]">
            Frequently asked
          </h2>
        </div>

        <div className="flex w-full max-w-[1096px] flex-col border-t border-[#e4e2dc]">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question} className="border-b border-[#e4e2dc]">
                <button
                  type="button"
                  onClick={() => toggleAccordion(idx)}
                  className="flex w-full items-center justify-between gap-4 py-[22px] text-left transition-colors hover:text-[#2457ff]"
                  aria-expanded={isOpen}
                >
                  <span className="font-['Inter'] text-base font-semibold leading-[24.8px] text-[#12131c]">
                    {faq.question}
                  </span>
                  <span
                    className={`shrink-0 font-['Inter'] text-[20px] font-semibold text-[#2457ff] transition-transform duration-200 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>

                {isOpen && (
                  <div className="max-w-[760px] pb-[22px]">
                    <p className="font-['Inter'] text-[14.5px] leading-[22.48px] text-[#5a5c6b]">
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
