"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What is the difference between a traveler and a delegate?",
    answer:
      "A traveler is the individual taking part in business trips arranged or governed by your organization. A delegate is an authorized user permitted to book, manage, or modify travel on behalf of designated travelers within defined scope and company policy.",
  },
  {
    question: "Who can book for someone else?",
    answer:
      "Only individuals explicitly assigned delegation rights or organization administrators can book on behalf of others. The delegation scope strictly configures which employees or groups the delegate has permission to arrange rides for.",
  },
  {
    question: "What access does a delegate receive?",
    answer:
      "A delegate only receives scoped travel booking and trip coordination privileges. They never gain access to employee personal profiles, payment credentials, personal phone numbers, or administrative configuration settings.",
  },
  {
    question: "How do I add or remove a person from the organization?",
    answer:
      "Adding or removing members is handled securely in the Zoiko Rides Business portal under Users, travelers & delegates. Adding someone triggers an activation workflow, while deactivating someone immediately ceases all booking privileges without altering historical ride records.",
  },
  {
    question:
      "What happens if a user changes role or leaves the organization?",
    answer:
      "When someone changes internal roles, their delegation scope should be reassessed in the management console. When an individual departs, their access is deactivated through the governed offboarding workflow while past trip receipts and audit data remain preserved.",
  },
  {
    question: "How are permission changes controlled and audited?",
    answer:
      "All role updates, user additions, and delegation assignments pass through governed workflows that maintain tamper-resistant audit logs. Administrators can review historical permission actions whenever compliance reporting is required.",
  },
];

export default function PeopleDelegatesFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="w-full bg-white px-5 py-16 sm:px-8 md:px-12 lg:px-20 lg:py-20 xl:px-36">
      <div className="mx-auto max-w-[900px]">
        {/* Title */}
        <h2 className="text-center font-['Space_Grotesk'] text-3xl font-bold leading-tight text-[#0B1528] sm:text-4xl">
          Frequently asked questions
        </h2>

        {/* FAQ Accordion List */}
        <div className="mt-10 flex flex-col gap-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(idx)}
                  className="flex w-full items-center justify-between p-6 text-left transition-colors hover:bg-gray-50/50"
                >
                  <span className="pr-4 font-['Space_Grotesk'] text-base font-bold text-[#0B1528] sm:text-lg">
                    {item.question}
                  </span>
                  <div
                    className={`flex h-6 w-6 shrink-0 items-center justify-center transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    <ChevronDown className="h-5 w-5 text-[#0B1528]" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 font-['Inter'] text-sm leading-6 text-[#475569] sm:text-base">
                    {item.answer}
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
