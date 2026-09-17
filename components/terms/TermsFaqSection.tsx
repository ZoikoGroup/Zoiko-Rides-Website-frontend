"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FAQS = [
  {
    question: "Which Terms apply to me?",
    answer:
      "It depends on your role, product, and market. If that can't be determined from what's public here, we'll say so and point you to Contact for a definitive answer.",
  },
  {
    question: "When do these Terms take effect?",
    answer:
      "The Terms take effect from the moment of publication or upon your explicit acceptance when registering or booking a ride.",
  },
  {
    question: "Do I have to accept new Terms if they change?",
    answer:
      "If material changes are introduced, you will be prompted to review and accept the updated version within the app or platform.",
  },
  {
    question: "Can I cancel a ride or get a refund?",
    answer:
      "Cancellation rules and refund eligibility depend on the specific ride product and booking terms confirmed at the time of your reservation.",
  },
  {
    question: "Who actually provides my ride?",
    answer:
      "Rides are fulfilled by licensed independent drivers or approved fleet operators compliant with local regulatory authority standards.",
  },
  {
    question: "How is my data used?",
    answer:
      "Your personal data is handled strictly in accordance with our Privacy Policy. For detailed information on data collection, processing, and user rights, please review the Privacy page.",
  },
];

export function TermsFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center">
            <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
              FAQ
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-10">
              Common questions about these Terms
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-10 divide-y divide-stone-200">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <ScrollReveal key={faq.question} delay={index * 0.05}>
                <div className="py-4">
                  <button
                    type="button"
                    onClick={() => toggleAccordion(index)}
                    className="flex w-full items-center justify-between text-left focus:outline-none cursor-pointer py-1"
                  >
                    <span className="text-base font-semibold text-zinc-900 font-['Space_Grotesk'] leading-6">
                      {faq.question}
                    </span>
                    <span className="ml-4 flex size-5 shrink-0 items-center justify-center text-gray-500">
                      <svg
                        className={`size-4 transform transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </span>
                  </button>
                  {isOpen && (
                    <div className="mt-3 pr-8 text-sm leading-6 text-gray-600 font-['Inter']">
                      {faq.answer}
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
