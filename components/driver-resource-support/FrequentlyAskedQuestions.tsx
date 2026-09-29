"use client";

import React, { useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

export default function FrequentlyAskedQuestions() {
  // Index 0 is open by default as shown in the image reference
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FaqItem[] = [
    {
      question: "How do I submit a support request?",
      answer:
        'Select a topic above that matches your issue, then click "Get help" to be taken to the secure support submission flow. You can describe your issue in detail and attach any relevant documents or screenshots.',
    },
    {
      question: "What information should I include in my request?",
      answer:
        "Include relevant context such as your account identifier, transaction or trip references, timestamps, specific error messages, and any supporting screenshots or documents to help our teams investigate faster.",
    },
    {
      question: "What topics can support help with?",
      answer:
        "Support handles operational questions, technical API integrations, settlements guidance, compliance requirements, reporting queries, account administration, and routing to authorized decision teams.",
    },
    {
      question: "Can I track the status of my case?",
      answer:
        "Yes. Once submitted, your case is tracked through secure communication channels where you receive real-time status updates, review progress, and communicate directly with the assigned support specialists.",
    },
    {
      question: "What happens if support cannot resolve my issue?",
      answer:
        "If your inquiry requires specialized adjustments or authorized decisions (such as earnings overrides or formal appeals), support will securely route your case to the accountable governance team.",
    },
    {
      question: "Can I appeal a support decision?",
      answer:
        "Yes, sensitive matters like compliance rulings, financial adjustments, or account restrictions can be submitted through designated escalation channels for formal review by accountable teams.",
    },
    {
      question: "How do I report a safety issue?",
      answer:
        "Safety incidents are handled through an urgent, separate emergency path to ensure immediate prioritization and routing to specialized on-call safety response teams.",
    },
  ];

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div id="faq" className="w-full bg-white py-16 px-4 md:px-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Header Section */}
        <div className="text-center">
          <h1 className="text-3xl font-['Space_Grotesk'] md:text-4xl font-extrabold text-neutral-900 tracking-tight">
            Frequently asked questions
          </h1>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white border border-neutral-200/80 rounded-2xl p-6 transition-all shadow-2xs"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between text-left focus:outline-none group"
                >
                  <span className="text-base md:text-lg font-bold text-neutral-900">
                    {faq.question}
                  </span>
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-neutral-500 flex-shrink-0 ml-4 transition-colors">
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </div>
                </button>
                {isOpen && (
                  <div className="mt-4 pr-6 pt-2 border-t border-neutral-100">
                    <p className="text-sm md:text-base text-neutral-600 leading-relaxed">
                      {faq.answer}
                    </p>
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
