"use client";

import { useState } from "react";

export default function DriveApplicationFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How do I apply to drive?",
      a: "Review the current Requirements page for your approved market, start the Application, complete the steps the onboarding process asks for, submit, and follow the authoritative status shown in your application. You can save and resume at any time."
    },
    {
      q: "What documents do I need?",
      a: "Requirements can vary by approved market and application path. The Requirements page and your application show exactly what documents are needed for your specific situation."
    },
    {
      q: "Does submitting my application mean I can drive?",
      a: "No. Submission confirms that we received your intake only. Authoritative verification of your identity, license, vehicle, and other requirements must be completed before you are eligible to drive."
    },
    {
      q: "Can everyone apply?",
      a: "Application availability and eligibility depend on approved market and policy requirements. Not every market or region is open for new applications at all times."
    },
    {
      q: "How long does it take to get approved?",
      a: "The time varies depending on verification requirements and your specific market. Your application shows authoritative status updates."
    },
    {
      q: "What if I have a question during the application?",
      a: "Application support is available through our dedicated support channel. If you encounter a technical issue or need help, contact our support team."
    }
  ];

  return (
    <section className="bg-[#f9fafb] py-16 md:py-24">
      <div className="max-w-[900px] mx-auto px-4 sm:px-6">
        <h2 className="text-3xl md:text-[40px] font-bold text-gray-900 font-heading tracking-tight text-center mb-12">
          Frequently Asked Questions
        </h2>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm transition-all"
            >
              <button 
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="font-bold text-gray-900 text-base">{faq.q}</span>
                <span className={`transform transition-transform ${openIndex === idx ? "rotate-180" : ""}`}>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 7.5L10 12.5L15 7.5" stroke="#111827" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </button>
              {openIndex === idx && (
                <div className="px-6 pb-6 text-gray-700 text-[15.2px] leading-[25.8px]">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
