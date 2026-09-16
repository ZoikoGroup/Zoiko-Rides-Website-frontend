"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const faqs = [
  {
    question: "Who should contact sales?",
    answer:
      "Prospective organizations looking to set up corporate accounts, policy controls, employee or guest mobility, airport travel, or custom billing structures.",
  },
  {
    question: "Can I get pricing here?",
    answer:
      "Business pricing depends on your team size, locations, and travel requirements. We provide transparent pricing during our introductory conversation.",
  },
  {
    question: "Is Zoiko for Business available in my market?",
    answer:
      "Zoiko for Business operates in all active launch and expansion markets. When you submit your country, our sales team confirms exact regional coverage.",
  },
  {
    question: "Will this book a demo or meeting automatically?",
    answer:
      "No. We review your intake context to ensure we connect you with the right specialist who can schedule a live demonstration or conversation tailored to your needs.",
  },
  {
    question: "Can you integrate with our systems?",
    answer:
      "Yes. Zoiko for Business supports integrations with standard corporate travel management systems, expense software, and identity providers where configured.",
  },
  {
    question: "I'm already a customer — where do I go?",
    answer:
      "If you already have a Zoiko for Business account, please head directly to Business Support for instant account management, ride assistance, and invoice questions.",
  },
  {
    question: "What information should I not submit here?",
    answer:
      "Please do not include passenger names, payment cards, active booking codes, credentials, or urgent safety reports in this form.",
  },
];

export default function TalkToSalesFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <ScrollReveal>
<section className="w-full bg-white py-16 sm:py-20 md:py-24">
      <div className="mx-auto flex w-full max-w-[1020px] flex-col items-center gap-12 px-6 sm:px-10">
        {/* Header */}
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-slate-500">
            QUESTIONS
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-gray-900 sm:text-4xl">
            Talk to Sales, answered
          </h2>
        </div>

        {/* Accordion */}
        <div className="w-full divide-y divide-gray-200 border-b border-t border-gray-200">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className="w-full">
                <button
                  type="button"
                  onClick={() => toggleFaq(index
  </ScrollReveal>
  );
}
                  className="flex w-full items-center justify-between py-6 text-left transition-colors duration-150 hover:text-blue-600"
                >
                  <span className="font-sans text-base font-semibold text-gray-900 sm:text-lg">
                    {faq.question}
                  </span>
                  <span
                    className={`ml-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xl font-light text-slate-400 transition-transform duration-200 ${
                      isOpen ? "rotate-45 text-blue-600" : ""
                    }`}
                  >
                    +
                  </span>
                </button>

                {isOpen && (
                  <div className="pb-6 pr-8">
                    <p className="font-sans text-sm leading-relaxed text-slate-600 sm:text-base">
                      {faq.answer}
                    </p>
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
