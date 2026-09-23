"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "Does the guest need to install the app?",
    answer:
      "No. Guests do not need to download an app, create an account, or provide payment details. They receive a secure mobile web link via SMS or email containing live trip status, driver details, and safety options.",
  },
  {
    question: "Who pays for a guest ride?",
    answer:
      "The booking organization is the sole payer of record. All ride charges are billed directly to your organization's corporate payment method and allocated to the designated cost center or project code.",
  },
  {
    question: "Can we schedule guest rides in advance?",
    answer:
      "Yes. Arrangers can schedule rides in advance for scheduled flights, meetings, or events, as well as request on-demand rides for immediate departure, subject to your contract and regional market capability.",
  },
  {
    question: "How does the guest get trip information?",
    answer:
      "Once a driver is canonically assigned and confirmed, the guest receives an update with a link displaying vehicle make, model, color, license plate, driver name, and real-time live map tracking.",
  },
  {
    question: "Can we add assistance requirements for a guest?",
    answer:
      "Yes. When creating the booking, arrangers can request wheelchair accessible vehicles (WAV) where supported and include specific pickup notes, such as meeting at reception or curbside assistance.",
  },
  {
    question: "What if the guest can't be reached?",
    answer:
      "Arrangers can monitor delivery status in real-time from the dashboard and immediately correct contact details or re-trigger SMS/email links before the driver arrives. Original booking evidence is preserved throughout.",
  },
  {
    question: "Where does a guest get help during a trip?",
    answer:
      "The secure web trip link includes a dedicated safety button with one-touch emergency escalation, direct masked phone calling to the assigned driver, and 24/7 access to Zoiko live support.",
  },
];

export default function GuestTravelFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-white py-16 sm:py-20 md:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center gap-12 px-6 sm:px-10 lg:px-16">
        {/* Header - Centered */}
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-slate-500">
            QUESTIONS
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-gray-900 sm:text-4xl md:text-[40px]">
            Guest travel, answered
          </h2>
        </div>

        {/* FAQ Accordion List with Horizontal Dividers */}
        <div className="flex w-full max-w-[960px] flex-col divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className="flex flex-col transition-colors">
                <button
                  onClick={() => toggleFaq(index)}
                  className="flex w-full items-center justify-between py-5 text-left focus:outline-hidden group cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-['Space_Grotesk'] text-sm font-bold text-gray-900 sm:text-base group-hover:text-blue-600 transition-colors">
                    {faq.question}
                  </span>
                  <div
                    className={`ml-4 flex h-6 w-6 shrink-0 items-center justify-center text-blue-600 transition-transform duration-200 ${
                      isOpen ? "rotate-45" : ""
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
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </div>
                </button>

                {isOpen && (
                  <div className="pb-5 pt-1 pr-8">
                    <p className="font-sans text-xs leading-relaxed text-slate-600 sm:text-sm">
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
