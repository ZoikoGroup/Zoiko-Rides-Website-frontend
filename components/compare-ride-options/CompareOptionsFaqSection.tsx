"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FAQS = [
  {
    question: "Why do prices change between viewing and confirming?",
    answer:
      "Prices reflect live market conditions, route demand, estimated traffic, and available driver supply for your exact trip. If market conditions update before you confirm, the quote refreshes so you always have accurate pricing.",
  },
  {
    question: 'What does "selected" actually mean?',
    answer:
      'Selecting an option holds your chosen ride category and references that active quote for your review step. Nothing is charged or booked until you review and explicitly confirm your trip.',
  },
  {
    question: "Why don't I see every ride type here?",
    answer:
      "Only vehicle classes that are actively operational and eligible for your route, pickup location, and specific criteria in your city are displayed.",
  },
  {
    question: "What happens if my quote expires?",
    answer:
      "When a quote ages past its validity window, the platform prompts a quick refresh to verify latest vehicle availability and current pricing before you proceed.",
  },
  {
    question: "Can I add accessibility requirements?",
    answer:
      "Yes. You can specify accessibility needs such as wheelchair ramps, low-entry vehicles, or assistance requirements. Incompatible rides will be filtered out to guarantee capability match.",
  },
  {
    question: "What if no options are available?",
    answer:
      "If no vehicles are currently eligible for your route, we display a clear unavailable state rather than a misleading fallback. You can schedule for a later time or check our coverage in Locations.",
  },
];

export function CompareOptionsFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-stone-100 py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col items-center gap-8">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col items-center text-center gap-2">
          <div className="text-zinc-500 text-xs font-semibold font-heading tracking-tight uppercase">
            QUESTIONS
          </div>
          <h2 className="text-zinc-900 text-3xl sm:text-4xl font-bold font-heading leading-tight">
            Comparing options, answered
          </h2>
        </ScrollReveal>

        {/* FAQ Accordion */}
        <ScrollReveal delay={0.08} className="w-full max-w-4xl flex flex-col divide-y divide-stone-200">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={faq.question} className="py-4 sm:py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="text-base sm:text-lg font-semibold font-heading text-zinc-900 group-hover:text-blue-600 transition-colors">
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
                      <div className="pt-3 pr-8">
                        <p className="text-sm sm:text-base font-normal font-sans leading-relaxed text-zinc-600">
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
