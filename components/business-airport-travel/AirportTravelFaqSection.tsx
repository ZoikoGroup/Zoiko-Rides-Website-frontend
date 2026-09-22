"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const faqs = [
  {
    question: "Does linking my flight change my booking automatically?",
    answer:
      "No — flight context informs scheduled assurance only. Your booking and its terms remain governed by Booking and Reservation, not by flight status.",
  },
  {
    question: "What happens if my flight is delayed or canceled?",
    answer:
      "If your flight is delayed, our system evaluates the updated timing and maintains capacity assurance. If canceled, your booking is not silently canceled; you have the option to manually reschedule or cancel.",
  },
  {
    question: "Is airport pickup guaranteed?",
    answer:
      "We provide capacity assurance and proactive replacement depth rather than misleading blanket guarantees, ensuring transparent visibility from request to fulfillment.",
  },
  {
    question: "Who pays for the ride — the traveler or the organization?",
    answer:
      "Payment follows your organization's business policy. Charges can be billed directly to the corporate account, specific cost center, or expensed by the traveler where designated.",
  },
  {
    question: "Can I request accessibility support for an airport pickup?",
    answer:
      "Yes. Functional and vehicle accessibility requirements can be selected during the booking process, ensuring drivers and vehicles equipped to meet specific needs are assigned.",
  },
];

export default function AirportTravelFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-white py-16 sm:py-20 md:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1000px] flex-col items-center gap-12 px-6 sm:px-10">
        {/* Header */}
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-blue-600">
            QUESTIONS
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-gray-900 sm:text-4xl">
            Airport travel, answered
          </h2>
        </div>

        {/* Accordion List */}
        <div className="w-full divide-y divide-gray-200 border-b border-t border-gray-200">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className="w-full">
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="flex w-full items-center justify-between py-6 text-left transition-colors duration-150 hover:text-blue-600"
                >
                  <span className="font-sans text-base font-bold text-gray-900 sm:text-lg">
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
      </ScrollReveal>
    </section>
  );
}
