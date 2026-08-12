"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FAQS = [
  {
    question: "Is Zoiko available in my city?",
    answer:
      "Availability varies by market. Enter your city in the availability section above and we'll let you know if Zoiko is already there, or when it's coming.",
  },
  {
    question: "How do I schedule a ride ahead of time?",
    answer:
      "Switch to the Schedule tab in the ride widget, choose your pickup time, and we'll confirm your ride details closer to departure.",
  },
  {
    question: "What if the ride type I want isn't shown?",
    answer:
      "Ride options depend on your pickup location. If a ride type isn't shown, it isn't currently available in your area — try adjusting your pickup point or checking back later.",
  },
  {
    question: "Can I request an accessible vehicle in advance?",
    answer:
      "Yes. Select Accessible when choosing your ride type and, where available, you can request it ahead of time to make sure a suitable vehicle is ready.",
  },
  {
    question: "How do I contact support during a trip?",
    answer:
      "Open in-app support from your active trip screen at any time — before, during, or after your ride — to reach our team.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-surface-muted">
      <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <ScrollReveal>
          <p className="font-heading text-xs font-semibold uppercase tracking-widest text-brand-navy/50">
            Questions
          </p>
          <h2 className="mt-3 text-3xl font-bold text-brand-navy sm:text-4xl">
            Frequently asked
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-10 divide-y divide-brand-navy/10 border-t border-brand-navy/10">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-semibold text-brand-navy">{faq.question}</span>
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center text-brand-blue">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-sm text-brand-navy/60">{faq.answer}</p>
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
