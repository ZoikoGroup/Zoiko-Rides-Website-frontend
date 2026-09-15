"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FAQS = [
  {
    question: "Does downloading the app mean I'm approved to drive?",
    answer:
      "No. Driver readiness depends on verified identity, driver and vehicle eligibility, applicable market policy and any account restrictions. The app helps manage your readiness, but installing it alone does not make you eligible to drive.",
  },
  {
    question: "How do ride offers work?",
    answer:
      "When you go online and are active in an operating area, eligible ride offers appear with upfront route details, earning basis, estimated trip duration, and time-bounded acceptance countdowns.",
  },
  {
    question: "Can I see my earnings in the app?",
    answer:
      "Yes. Live earnings, completed trip summaries, base fares, tips, distance/time multipliers, and scheduled adjustments are visible in real-time in the Driver app.",
  },
  {
    question: "How do payouts work?",
    answer:
      "Payouts are ledger-derived and settled on regular cycles directly to your linked bank account or debit card. Detailed statements reflect gross and net totals with complete transparency.",
  },
  {
    question: "What if my account is restricted?",
    answer:
      "If any restrictions are placed on your account due to document expirations or quality reviews, the Account Status screen will display explicit reasons and clear steps to submit evidence or request review.",
  },
  {
    question: "Where can I get help?",
    answer:
      "You can access 24/7 dedicated in-app support, visit our Help Centre, or submit inquiries through the Fleet & Partner Support channels.",
  },
];

export function DriverAppFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-16 sm:py-24 border-b border-stone-200/60">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col items-center gap-10">
        {/* Header */}
        <ScrollReveal className="flex flex-col items-center text-center gap-2">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-zinc-900 leading-tight">
            Frequently asked questions
          </h2>
        </ScrollReveal>

        {/* FAQ List */}
        <ScrollReveal
          delay={0.08}
          className="w-full max-w-[900px] flex flex-col gap-3"
        >
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className="bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-stone-200 overflow-hidden shadow-2xs transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left cursor-pointer group"
                >
                  <span className="text-base font-semibold font-sans text-zinc-900 group-hover:text-blue-600 transition-colors">
                    {faq.question}
                  </span>
                  <span className="flex size-7 shrink-0 items-center justify-center text-blue-600">
                    {isOpen ? <Minus className="size-5" /> : <Plus className="size-5" />}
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
                      <div className="px-5 pb-5 pt-0">
                        <p className="text-sm sm:text-base font-normal font-sans leading-relaxed text-slate-600">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}
