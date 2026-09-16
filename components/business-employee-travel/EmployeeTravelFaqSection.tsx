"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "What is employee travel?",
    answer:
      "Employee travel is a governed corporate mobility solution allowing eligible team members to arrange business rides within company policy. The organization configures rules, traveler eligibility, approval gates, and payment attribution, keeping expenses compliant and auditable.",
  },
  {
    question: "Who can arrange an employee's ride?",
    answer:
      "Depending on your company's setup, rides can be arranged directly by the employee through self-service access or on their behalf by authorized workplace administrators, travel managers, or delegates.",
  },
  {
    question: "How does company policy apply?",
    answer:
      "Company policies are evaluated server-side at the time of ride request. Parameters like permitted service tiers, geofences, operating hours, budget limits, and mandatory approval workflows are enforced automatically before a ride offer is dispatched.",
  },
  {
    question: "How are costs attributed?",
    answer:
      "Costs are mapped directly to defined business cost centers, project codes, or central corporate billing accounts. Detailed trip records and VAT invoices are generated upon ride completion without requiring employees to submit out-of-pocket receipts.",
  },
  {
    question: "Can admins see where employees are?",
    answer:
      "No broad continuous location surveillance is performed. Authorized administrators can only access scoped, purpose-filtered trip details (such as live in-progress trip status, traveler name, start/end timestamps, and cost attribution) for duty of care and operational governance.",
  },
  {
    question: "What if a trip needs an accessible vehicle?",
    answer:
      "Accessibility requirements such as wheelchair-accessible vehicles (WAV), service animal accommodations, and specific driver communication preferences can be designated during profile configuration or trip arrangement where supported in your market.",
  },
  {
    question: "How do safety and support work?",
    answer:
      "Urgent safety is maintained as an independent, always-accessible channel with immediate emergency response capabilities. General questions, billing adjustments, and non-emergency feedback are handled separately by dedicated corporate support teams.",
  },
];

export default function EmployeeTravelFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-white py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[920px] flex-col items-center gap-8 px-6 sm:px-10">
        {/* Header */}
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="font-['Space_Grotesk'] text-xs font-semibold tracking-wider text-zinc-500 uppercase">
            QUESTIONS
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl">
            Employee travel, answered
          </h2>
        </div>

        {/* Accordion List */}
        <div className="flex w-full flex-col border-t border-stone-200">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="border-b border-stone-200 py-2">
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="flex w-full items-center justify-between py-4 text-left transition-colors hover:text-blue-600"
                  aria-expanded={isOpen}
                >
                  <span className="font-['Space_Grotesk'] text-base font-semibold text-zinc-900 sm:text-lg">
                    {faq.question}
                  </span>
                  <span
                    className={`ml-4 text-2xl font-normal text-blue-600 transition-transform duration-200 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>

                {isOpen && (
                  <div className="pb-4 pt-1">
                    <p className="font-sans text-sm sm:text-base font-normal leading-7 text-zinc-600">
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
