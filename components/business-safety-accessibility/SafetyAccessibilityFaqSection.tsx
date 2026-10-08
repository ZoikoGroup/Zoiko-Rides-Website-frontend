"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How do I request accessibility or assistance for a business ride?",
    answer:
      "Accessibility and assistance options are configured directly in the booking flow. When requesting or scheduling a business ride—for yourself, a colleague, or a guest—select the specific capabilities needed (such as wheelchair accessibility, extra boarding time, or text-first communication) before confirming.",
  },
  {
    question:
      "Does requesting assistance guarantee a particular vehicle or availability?",
    answer:
      "No. Assistance requests communicate required capabilities so Zoiko Rides can match appropriate vehicles and drivers. Availability is shown and confirmed in real time during the booking flow; if a capability cannot be fulfilled in a specific area, you will be notified before the ride is confirmed.",
  },
  {
    question: "What accessibility information should I prepare before booking?",
    answer:
      "Prepare only practical capability and boarding needs that impact the trip (such as step-free entry, space for mobility equipment, or communication preferences), plus helpful pickup access notes. Diagnoses, medical histories, and unrelated personal details are never required.",
  },
  {
    question: "When should I use safety/SOS instead of general support?",
    answer:
      "Use the dedicated safety/SOS flow immediately if someone is in immediate danger or experiencing an active safety emergency. Call local emergency services (e.g. 999 or 911) if urgent intervention is needed. For non-urgent issues like a missed preference, app questions, or service feedback, contact general business support.",
  },
  {
    question: "How do I report an accessibility-related issue after a ride?",
    answer:
      "Open your completed trip in the Zoiko Rides portal or app, or visit the support center and select 'Report an accessibility issue'. Provide the trip details and note what occurred so our specialized support team can follow up and investigate.",
  },
];

export default function SafetyAccessibilityFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="w-full bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-12 xl:px-24">
      <div className="mx-auto max-w-[900px]">
        {/* Section Heading */}
        <div className="text-center">
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-[#0B1528] sm:text-4xl">
            Frequently asked questions
          </h2>
        </div>

        {/* FAQ Accordion List */}
        <div className="mt-10 flex flex-col gap-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white transition-all duration-200 hover:border-gray-300"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="flex w-full items-center justify-between gap-4 p-6 text-left transition-colors focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-['Space_Grotesk'] text-base font-bold text-[#0B1528] sm:text-lg">
                    {faq.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-blue-600" : ""
                    }`}
                  >
                    <ChevronDown className="h-5 w-5" />
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-gray-100 px-6 pt-2 pb-6">
                    <p className="font-['Inter'] text-sm leading-6 text-[#475569] sm:text-base">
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
