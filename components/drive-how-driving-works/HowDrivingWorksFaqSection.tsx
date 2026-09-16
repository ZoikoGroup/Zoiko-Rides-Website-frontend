"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "How long does the whole process take?",
    answer:
      "Timing varies significantly by market. Application review, verification and vehicle inspection all have different timelines depending on demand and your local requirements. From starting an application to going online typically takes days to weeks, but check your market's specific timeline after you apply.",
  },
  {
    question: "What if I don't get approved?",
    answer:
      "If your application is not approved, you'll be provided with a clear reason. Depending on the requirement, you may be able to update your documents, request human review, or re-apply after resolving the issue.",
  },
  {
    question: "Can I drive whenever I want?",
    answer:
      "Yes, you choose when to go online and accept ride offers. There are no mandatory shifts or minimum hours, subject to local safety rules on consecutive driving hours.",
  },
  {
    question: "What vehicle types are eligible?",
    answer:
      "Vehicle requirements vary by market and service tier (standard, comfort, executive, XL). Typically, vehicles must meet minimum model year, safety inspection, and insurance standards.",
  },
  {
    question: "How is my earnings calculated?",
    answer:
      "Earnings are calculated per completed trip based on clear distance, time, and active incentives. A detailed earnings breakdown is provided for every ride.",
  },
  {
    question: "When do I get paid?",
    answer:
      "Earnings are added to your driver ledger immediately after trip completion. You can schedule standard weekly payouts to your bank account or use available instant payout options.",
  },
  {
    question: "What if I have a safety concern?",
    answer:
      "Use the dedicated Safety/SOS button in the Driver app for immediate access to on-call safety assistance and local emergency services.",
  },
  {
    question: "Can I be an independent contractor or employee?",
    answer:
      "Your classification depends on your specific market, operational model, and local regulations governing transportation networks.",
  },
];

export default function HowDrivingWorksFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="w-full bg-[#F8FAFC] py-16 sm:py-20 md:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[960px] flex-col gap-10 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <h2 className="text-center font-['Space_Grotesk'] text-3xl font-bold text-[#0A1128] sm:text-4xl md:text-[40px]">
          Frequently asked questions
        </h2>

        {/* Accordion List */}
        <div className="flex w-full flex-col gap-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-200"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="flex w-full items-center justify-between p-6 text-left focus:outline-hidden cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-['Inter'] text-base font-semibold text-[#0A1128] sm:text-lg">
                    {faq.question}
                  </span>
                  <div
                    className={`ml-4 flex h-6 w-6 shrink-0 items-center justify-center text-[#0A1128] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-slate-100 px-6 pb-6 pt-3">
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
