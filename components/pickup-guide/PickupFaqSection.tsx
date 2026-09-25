"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FAQ_ITEMS = [
  {
    question: "Where do I meet my ride at the airport?",
    answer:
      "Select your airport, terminal and direction above — we'll show the current, source-backed rideshare pickup point and numbered steps to get there.",
  },
  {
    question: "Is this guide available for every airport?",
    answer:
      "No — guidance is only shown for airports with approved, current guidance. If your airport isn't covered yet, you'll see that clearly rather than a guess.",
  },
  {
    question: "What if the pickup point recently changed?",
    answer:
      "Temporary changes are shown as a prominent notice above the standard guidance, with the replacement instruction and how long it's in effect.",
  },
  {
    question: "I'm already booked — where's my driver?",
    answer:
      "That's handled in your live ride details, not this guide — open your ride for real-time driver, vehicle and ETA information.",
  },
];

export function PickupFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        {/* Header */}
        <ScrollReveal className="flex flex-col items-center text-center">
          <span className="font-heading text-xs font-semibold uppercase tracking-wider text-blue-600">
            QUESTIONS
          </span>
          <h2 className="mt-2 font-heading text-3xl font-bold text-gray-900 sm:text-4xl">
            Pickup guide, answered
          </h2>
        </ScrollReveal>

        {/* Accordion */}
        <ScrollReveal delay={0.1} className="mx-auto mt-12 max-w-3xl">
          <div className="flex flex-col divide-y divide-slate-200 border-b border-t border-slate-200">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={item.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => toggleAccordion(index)}
                    className="flex w-full items-center justify-between text-left transition"
                  >
                    <span className="font-heading text-base font-semibold text-gray-900 sm:text-lg">
                      {item.question}
                    </span>
                    <span className="ml-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100">
                      {isOpen ? (
                        <Minus className="h-5 w-5 text-blue-600" />
                      ) : (
                        <Plus className="h-5 w-5 text-slate-500" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 font-sans text-sm leading-relaxed text-slate-600 sm:text-base">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
