"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "What should I do if I feel unsafe during a trip?",
    answer:
      "Use the dedicated Rider Safety action inside your live trip — it's built for priority handling with current trip context where supported by your market.",
  },
  {
    question: "Does Zoiko Rides call emergency services for me?",
    answer:
      "Where supported by local market regulations and technical integration, the in-trip emergency action can facilitate connection or share trip details with local authorities. In any immediate emergency, you should always dial your local emergency services (e.g. 999 or 911) directly.",
  },
  {
    question: "Can my employer see my trip location through trip sharing?",
    answer:
      "No. Trip sharing is scoped exclusively to contacts you explicitly authorize on a per-trip basis. Organization duty-of-care features provide authorized administrators with filtered trip status and timestamps, never continuous personal location tracking.",
  },
  {
    question: "What happens after I report a serious incident?",
    answer:
      "A formal Safety Case is created with immutable evidence logs. A dedicated human safety response team reviews the incident, conducts necessary checks, and determines appropriate follow-up actions in accordance with safety governance policies.",
  },
];

export default function RiderSafetyFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-white py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[920px] flex-col items-center gap-8 px-6 sm:px-10">
        {/* Header */}
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="font-['Space_Grotesk'] text-xs font-semibold tracking-wider text-blue-600 uppercase">
            QUESTIONS
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
            Rider safety, answered
          </h2>
        </div>

        {/* Accordion List */}
        <div className="flex w-full flex-col border-t border-slate-200">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="border-b border-slate-200 py-2">
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="flex w-full items-center justify-between py-4 text-left transition-colors hover:text-blue-600 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-['Space_Grotesk'] text-base font-semibold text-gray-900 sm:text-lg">
                    {faq.question}
                  </span>
                  <span
                    className={`ml-4 text-2xl font-normal text-slate-600 transition-transform duration-200 ${
                      isOpen ? "rotate-45 text-blue-600" : ""
                    }`}
                  >
                    +
                  </span>
                </button>

                {isOpen && (
                  <div className="pb-4 pt-1">
                    <p className="font-sans text-sm sm:text-base font-normal leading-7 text-slate-600">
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
