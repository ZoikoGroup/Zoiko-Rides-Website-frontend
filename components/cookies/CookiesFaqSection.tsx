"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FAQS = [
  {
    question: "What cookies does Zoiko Rides use?",
    answer:
      "See the Technology registry above — it's the single source of truth, sourced from the approved CookieTechnologyRegistry.",
  },
  {
    question: "How do I turn cookies off?",
    answer:
      "You can manage your preferences directly in Cookie settings, or configure your browser or device controls to block or delete cookies at any time.",
  },
  {
    question: "Does deleting cookies withdraw my consent?",
    answer:
      "Deleting cookies clears existing stored files on your local device but does not automatically withdraw consent preferences. Your recorded preference in Cookie settings is what actually governs future use.",
  },
  {
    question: "Do you use cookies for advertising?",
    answer:
      "We don't present this as a factual disclosure unless an approved advertising or marketing technology actually exists for this scope. As of this version, no such technology has been published to the registry.",
  },
  {
    question: "Are web cookies and app tracking the same thing?",
    answer:
      "No. Web cookies and mobile app technologies are different mechanisms and aren't treated as interchangeable. Mobile app technologies and device identifiers are disclosed on their own terms.",
  },
];

export function CookiesFaqSection() {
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
              Common cookie questions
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
                    <span className="text-base font-bold text-zinc-900 font-['Inter'] leading-6">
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
