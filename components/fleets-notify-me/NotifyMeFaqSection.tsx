"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const FAQS = [
  {
    q: "Can you tell me when applications open?",
    a: "We notify registered partners as soon as market applications open in your selected region.",
  },
  {
    q: "Will this put me ahead of other applicants?",
    a: "No. Signing up records your interest and ensures you receive timely notifications. All applications are reviewed on merit when opened.",
  },
  {
    q: "What kind of update will I receive?",
    a: "You'll receive direct email updates specific to the markets and opportunity types you selected.",
  },
  {
    q: "Can I unsubscribe later?",
    a: "Yes. Every update email includes a one-click unsubscribe and preferences management link.",
  },
  {
    q: "Can I choose the market or partnership type?",
    a: "Yes. You can select specific countries, cities, and types of partner updates you're interested in.",
  },
  {
    q: "Why do I need to confirm my email?",
    a: "Confirmation ensures that updates reach your authorized inbox and prevents unauthorized signups.",
  },
  {
    q: "What if I sign up twice?",
    a: "Signing up again with the same email updates your existing preferences instead of creating duplicate records.",
  },
];

export const NotifyMeFaqSection = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaq((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="w-full px-4 md:px-10 lg:px-24 py-20 bg-[#FBFCFF] flex flex-col items-center">
      <div className="w-full max-w-[834px] flex flex-col items-center gap-10">
        <h2 className="text-[#12131C] text-3xl md:text-5xl font-bold font-['Space_Grotesk'] text-center">
          Frequently asked questions
        </h2>

        <div className="flex w-full flex-col gap-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;

            return (
              <div
                key={idx}
                className="w-full bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="flex w-full min-h-[71px] items-center justify-between gap-4 px-6 py-4 text-left cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-[#12131C] text-base font-semibold font-['Space_Grotesk'] pr-4">
                    {faq.q}
                  </span>
                  <span
                    className={`flex size-6 shrink-0 items-center justify-center transition-transform duration-300 ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                  >
                    <svg
                      width="12"
                      height="8"
                      viewBox="0 0 12 8"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M6 8L0 0H12L6 8Z" fill="#12131C" />
                    </svg>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-0">
                        <p className="text-[#4F5262] text-base font-['Inter'] leading-relaxed">
                          {faq.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
