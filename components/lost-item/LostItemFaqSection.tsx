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
    question: "How do I report a lost item after a ride?",
    answer:
      "Choose the relevant ride if you can, describe the item briefly, and submit through the form above. If you're not sure which ride, use the fallback option instead.",
  },
  {
    question: "Can I contact the driver about a lost item?",
    answer:
      "To protect privacy and safety for both parties, we do not provide personal phone numbers. All communication is routed securely through Zoiko support agents or masked in-app connections.",
  },
  {
    question: "What if I can't find the ride?",
    answer:
      "You can choose \"Continue without selecting a ride\" in Step 1, or contact support directly through our fallback form with approximate trip date, time, and locations.",
  },
  {
    question: "What should I avoid sharing in a lost item report?",
    answer:
      "Never include passwords, account PINs, credit card numbers, or sensitive government ID identifiers in the text description.",
  },
  {
    question: "Is recovery guaranteed?",
    answer:
      "While we make every effort to assist and coordinate with drivers, recovery and return timelines depend on vehicle location, driver availability, and whether the item was found in the vehicle.",
  },
];

export default function LostItemFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center gap-10 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[700px] flex-col items-center gap-3 text-center">
          <span className="font-['Inter'] text-xs font-semibold uppercase tracking-wide text-blue-600">
            FAQ
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl md:text-[40px]">
            Common lost item questions
          </h2>
        </div>

        {/* FAQ Accordion */}
        <div className="w-full max-w-[760px] divide-y divide-stone-200">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div key={idx} className="py-4 sm:py-5">
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="flex w-full items-center justify-between gap-4 text-left transition-colors cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-['Space_Grotesk'] text-base font-semibold text-zinc-900 sm:text-lg">
                    {faq.question}
                  </span>
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-gray-600 transition-transform duration-200">
                    {isOpen ? (
                      <Minus className="h-4 w-4 stroke-[2.5]" />
                    ) : (
                      <Plus className="h-4 w-4 stroke-[2.5]" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="pt-3 pr-8">
                    <p className="font-['Inter'] text-sm font-normal leading-relaxed text-gray-600 sm:text-base">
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
