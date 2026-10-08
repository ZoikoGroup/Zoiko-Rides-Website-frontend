"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "How do I get urgent safety help while driving?",
    answer:
      "Use the prominent Emergency / SOS action in your app dashboard or trip flow for immediate or severe safety threats. It connects you directly with the appropriate urgent assistance path.",
  },
  {
    question:
      "What's the difference between Emergency/SOS and Report a safety incident?",
    answer:
      "Emergency/SOS is designed for immediate, severe safety threats requiring urgent response. Report a safety incident is for post-event, non-immediate serious concerns or non-urgent safety reporting.",
  },
  {
    question: "Is a safety report the same as an insurance claim?",
    answer:
      "No. A safety report documents an incident for platform triage and safety review, whereas insurance claims are handled separately through dedicated coverage and claims channels.",
  },
  {
    question: "Can I appeal a safety-related restriction?",
    answer:
      "Yes. Applicable account restrictions or adverse actions can be submitted for human review through the designated appeal and review paths.",
  },
  {
    question: "What happens to the information I submit?",
    answer:
      "Submitted information is processed securely and used strictly for safety triage, authorized evidence review, and necessary case follow-up in accordance with our privacy standards.",
  },
  {
    question: "Does Zoiko Rides replace local emergency services?",
    answer:
      "No. In the event of a critical emergency, you should always contact local emergency services (such as police, fire, or medical dispatch) immediately.",
  },
];

export default function SafetyFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div id="safety-faq" className="w-full bg-[#F5F4F1] py-16 px-4 md:px-8 flex justify-center font-sans scroll-mt-20">
      <div className="w-full max-w-6xl flex flex-col items-start">
        {/* Header Section */}
        <div className="mb-12 text-left">
          <span className="text-xs font-semibold tracking-widest text-neutral-500 uppercase mb-3 block">
            QUESTIONS
          </span>
          <h1 className="text-3xl md:text-4xl lg:text-[38px] font-bold tracking-tight text-neutral-900">
            Safety, answered
          </h1>
        </div>

        {/* FAQ List */}
        <div className="w-full border-t border-b border-neutral-200">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="border-b border-neutral-200 last:border-b-0 transition-colors"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full py-6 flex items-center justify-between text-left group focus:outline-none"
                >
                  <span className="text-base md:text-lg font-semibold text-neutral-900 pr-4">
                    {faq.question}
                  </span>
                  <div className="w-7 h-7 flex-shrink-0 flex items-center justify-center text-blue-600 transition-transform">
                    {isOpen ? (
                      <Minus className="w-5 h-5" />
                    ) : (
                      <Plus className="w-5 h-5" />
                    )}
                  </div>
                </button>
                {isOpen && (
                  <div className="pb-6 pr-12 text-sm md:text-base text-neutral-600 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
