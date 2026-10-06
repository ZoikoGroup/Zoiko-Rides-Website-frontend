"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question:
      "What is the difference between a trip price, ledger posting, statement and report?",
    answer:
      "A trip price is the agreed fare for a specific booking. Ledger postings are the authoritative financial entries that record debits and credits on your account. Statements and invoices are legally binding billing artifacts generated periodically from the ledger. Operational reports provide high-level analytical summaries across travelers and teams to help you monitor activity and trends.",
  },
  {
    question: "How do cost centers and billing entities work?",
    answer:
      "Billing entities represent the legal entity responsible for invoices, governing payment terms, taxes, and currencies. Cost centers are internal attribution categories set by your organization, allowing you to track and assign expenses to specific projects, departments, or teams.",
  },
  {
    question: "Where can I find business statements or billing artifacts?",
    answer:
      "Authorized administrators can view and download current and historical statements, invoices, and CSV exports at any time by signing into the Business console and opening the 'Billing & statements' section.",
  },
  {
    question: "Are operational reports the source of financial truth?",
    answer:
      "No. Operational reports are analytical tools for monitoring travel volume, rider behavior, and policy compliance. While highly valuable for planning, only ledger postings and official monthly statements serve as your organization's financial system of record.",
  },
  {
    question:
      "What should I do if a report, statement or charge does not match?",
    answer:
      "Always check the report refresh date against the statement billing period first. If a mismatch persists, identify whether it relates to a single trip price (handled via trip receipt), cost allocation (adjusted in cost tools), or an invoice discrepancy (handled via Business Billing Support).",
  },
];

export default function CostBillingFaqSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toggleFAQ = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section
      ref={sectionRef}
      className={`w-full bg-[#F8FAFC] px-5 py-16 transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-20 xl:px-0 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto w-full max-w-[860px]">
        {/* Header */}
        <h2 className="text-center font-['Space_Grotesk'] text-3xl font-bold leading-tight text-[#0B1528] sm:text-4xl">
          Frequently asked questions
        </h2>

        {/* Accordions */}
        <div className="mt-10 flex flex-col gap-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(idx)}
                  className="flex w-full items-center justify-between p-6 text-left"
                >
                  <span className="font-['Space_Grotesk'] text-base font-bold text-[#0B1528] sm:text-lg">
                    {faq.question}
                  </span>
                  <div
                    className={`ml-4 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-50 text-gray-500 transition-transform duration-300 ${
                      isOpen ? "rotate-180 bg-blue-50 text-[#2563EB]" : ""
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden px-6 pb-6 pt-1">
                    <p className="font-['Inter'] text-sm font-normal leading-6 text-[#334155] sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
