"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FAQS = [
  {
    question: "How are driver earnings calculated?",
    answer:
      "Driver earnings are calculated based on multiple components that vary by market: base compensation per trip, time and distance driven, waiting time eligibility, and any applicable promotions. The exact calculation follows market-specific rules approved for your region.",
  },
  {
    question: "Are rider prices the same as driver earnings?",
    answer:
      "No. Rider price, driver earnings, and platform economics operate independently. What riders pay reflects consumer pricing and market demand, while driver earnings follow dedicated compensation structures.",
  },
  {
    question: "How do tips work?",
    answer:
      "100% of tips provided by passengers go directly to the driver, where tip features are enabled in your market.",
  },
  {
    question: "What happens after a trip ends?",
    answer:
      "Once completed, your trip details and earnings are calculated and recorded immediately in your driver app history.",
  },
  {
    question: "How do payouts work?",
    answer:
      "Aggregated trip payables move from scheduled to processing, and are deposited directly into your designated bank account according to your payout schedule.",
  },
  {
    question: 'What does "Processing" mean?',
    answer:
      "Processing means your payout has been initiated and is currently being cleared through the banking network to reach your account.",
  },
  {
    question: "Why might a payout be held?",
    answer:
      "Payouts may occasionally be held for routine compliance verification, bank account detail updates, or security reviews.",
  },
  {
    question: "Where can I see my statements?",
    answer:
      "You can view and download detailed weekly and monthly earnings statements anytime by logging into the DriverX app or partner portal.",
  },
];

export function EarningsFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#F7F8FC] py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <h2 className="text-3xl font-bold font-heading tracking-tight text-brand-navy sm:text-4xl">
            Frequently asked questions
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-12 space-y-3.5">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white transition-shadow hover:shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="text-base font-semibold font-heading text-brand-navy">{faq.question}</span>
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center text-brand-blue">
                    {isOpen ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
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
                      <div className="border-t border-gray-100 px-5 pb-5 pt-3">
                        <p className="text-sm font-normal font-sans leading-relaxed text-brand-navy/70">{faq.answer}</p>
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
