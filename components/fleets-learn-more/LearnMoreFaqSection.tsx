"use client";

import React, { useState } from "react";

interface FaqItem {
  question: React.ReactNode;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: (
      <>
        What types of fleets and transport operators can work with Zoiko
        <br className="hidden sm:inline" /> Rides?
      </>
    ),
    answer:
      "We work with licensed fleet operators, chauffeur companies, airport transfer specialists, executive transport providers, and accessible transport services who meet our vehicle, driver, and licensing standards.",
  },
  {
    question: "What should my fleet prepare before applying?",
    answer:
      "Prepare your operator license details, vehicle registration and insurance records, driver verification procedures, and information about your current dispatch technology.",
  },
  {
    question: "How are accessibility and specialist-service capabilities handled?",
    answer:
      "Specialist fleets (including Wheelchair Accessible Vehicles and executive chauffeur setups) are flagged in our marketplace to receive dedicated trip requests matching their specific vehicle attributes.",
  },
  {
    question: "What if applications aren’t open in my market?",
    answer:
      "You can sign up for market-specific notifications. We will send you a single email update as soon as applications open in your territory.",
  },
  {
    question: (
      <>
        What are API Federated, Connector Federated and Zoiko Managed
        <br className="hidden sm:inline" /> partnerships?
      </>
    ),
    answer:
      "API Federated connects your own software directly via REST/webhooks. Connector Federated uses an approved integration via your dispatch provider. Zoiko Managed lets you run your drivers and fleet directly inside Zoiko's tools.",
  },
  {
    question: "Does Zoiko Rides require a specific dispatch system?",
    answer:
      "No. We support custom API connections, major industry dispatch vendor integrations, or direct fleet management using our web console.",
  },
  {
    question: "What happens after I submit an application?",
    answer:
      "Our onboarding team reviews your documents, confirms operating market eligibility, sets up your commercial agreements, and guides you through technical testing before activating your fleet.",
  },
];

export const LearnMoreFaqSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="w-full px-4 sm:px-6 lg:px-12 py-16 md:py-24 bg-[rgba(251,252,255,1)] flex justify-center border-t border-[#E5E7EB]">
      <div className="w-full max-w-[920px] flex flex-col items-center gap-10">
        <h2 className="text-[#12131C] text-3xl sm:text-4xl lg:text-[40px] font-bold font-['Space_Grotesk'] text-center tracking-tight">
          Frequently asked questions
        </h2>

        <div className="w-full flex flex-col gap-3.5">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="w-full bg-white rounded-[14px] sm:rounded-2xl border border-[#E5E7EB] overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <span className="text-[#12131C] text-sm sm:text-base font-semibold font-['Inter'] leading-snug">
                    {faq.question}
                  </span>
                  <div className="shrink-0 flex items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/fleets-learn-more/SVG.png"
                      alt="toggle"
                      className={`w-3 h-3 object-contain transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-[rgba(79,82,98,1)] text-xs sm:text-sm font-normal font-['Inter'] leading-relaxed border-t border-gray-100">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
