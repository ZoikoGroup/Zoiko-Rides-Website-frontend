"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "How long does evaluation take?",
    answer:
      "Evaluation timelines vary significantly by market, application completeness and current volume. Initial evaluation may take days to weeks. Once approved, contracting and setup add additional time. You'll be updated throughout the process.",
  },
  {
    question: "What if I don't meet requirements?",
    answer:
      "If you do not meet specific criteria, our partner team will explain the gaps and guide you on what changes, certifications, or documentation are required to re-apply.",
  },
  {
    question: "Do requirements change?",
    answer:
      "Yes. Local regulations, safety standards, and operational policies evolve over time. Any updates to requirements are tracked, versioned, and communicated to existing and onboarding partners.",
  },
  {
    question: "What are my legal roles as a partner?",
    answer:
      "Specific roles (operator-of-record, merchant, payor, insurance bearer) are established and defined in your formal service agreement during contracting.",
  },
  {
    question: "Can I see the financial terms before I apply?",
    answer:
      "Commercial terms, commission tiers, and settlement frequencies are provided during the partner evaluation phase based on your market and operational model.",
  },
  {
    question: "What insurance must I have?",
    answer:
      "Partners must provide evidence of appropriate commercial ride-hail, fleet liability, and vehicle coverage compliant with local regulatory minimums.",
  },
  {
    question: "Can requirements be waived?",
    answer:
      "Core safety, identity verification, and legal compliance requirements cannot be waived. Certain technical and operational criteria may be tailored to your specific model.",
  },
  {
    question: "What documents will I need?",
    answer:
      "Typically business registration certificates, tax IDs, proof of commercial insurance, vehicle inspection logs, driver records, and KYB identity documents.",
  },
  {
    question: "What happens after I meet requirements?",
    answer:
      "Once evaluated and cleared, you will proceed to contract execution, technical/API onboarding, sandbox testing, and live market dispatch integration.",
  },
];

export default function PartnershipRequirementsFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="w-full bg-[#F8FAFC] py-16 sm:py-20 md:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[960px] flex-col gap-10 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-[#0A1128] sm:text-4xl md:text-[40px]">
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
