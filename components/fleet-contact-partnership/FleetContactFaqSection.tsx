"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Who should use the Contact Partnerships form?",
    answer:
      "Fleet operators, transport providers, technology integrators, and strategic partners who have questions or specialized proposals before or instead of submitting a formal operating application.",
  },
  {
    question:
      "Is contacting Partnerships the same as submitting a fleet application?",
    answer:
      "No. This form initiates an exploratory conversation and routes your enquiry to our commercial team. Formal fleet onboarding requires a full operating application through our qualification workflow where applications are open.",
  },
  {
    question: "What information should I provide?",
    answer:
      "Please provide your organization's legal name, primary operating market, contact details, and a brief description of what you'd like to discuss. You do not need to submit compliance documents, insurance policies, or driver records at this stage.",
  },
  {
    question:
      "Can I contact Zoiko Rides about API or dispatch-system integration?",
    answer:
      "Yes. Select 'Technology or integration' as your topic and outline your dispatch software, fleet management tool, or API specifications in the message field.",
  },
  {
    question: "What happens after I submit my enquiry?",
    answer:
      "You will receive an immediate on-screen reference ID. Our commercial partnerships team will review your enquiry and contact you through your preferred response channel.",
  },
];

export default function FleetContactFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="w-full bg-white px-5 py-16 sm:px-8 md:px-12 lg:px-20 lg:py-20 xl:px-36">
      <div className="mx-auto max-w-[900px]">
        {/* Title */}
        <h2 className="text-center font-['Space_Grotesk'] text-3xl font-bold leading-tight text-[#0B1528] sm:text-4xl">
          Frequently asked questions
        </h2>

        {/* FAQ Accordion List */}
        <div className="mt-10 flex flex-col gap-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(idx)}
                  className="flex w-full items-center justify-between p-6 text-left transition-colors hover:bg-gray-50/50"
                >
                  <span className="pr-4 font-['Space_Grotesk'] text-base font-bold text-[#0B1528] sm:text-lg">
                    {item.question}
                  </span>
                  <div
                    className={`flex h-6 w-6 shrink-0 items-center justify-center transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    <ChevronDown className="h-5 w-5 text-[#0B1528]" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 font-['Inter'] text-sm leading-6 text-[#475569] sm:text-base">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
