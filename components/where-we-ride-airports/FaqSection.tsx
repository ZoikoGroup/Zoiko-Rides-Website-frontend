"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const faqs = [
  {
    q: "How far in advance should I book an airport ride?",
    a: "You can book your airport ride up to 30 days in advance.",
  },
  {
    q: "What should I do if my flight is delayed?",
    a: "We monitor your flight status automatically if you provide your flight number.",
  },
  {
    q: "Can I request a ride for someone else to the airport?",
    a: "Yes, you can request a ride for a guest.",
  },
  {
    q: "Are there extra charges for airport rides?",
    a: "Airport facility fees and tolls may apply and are included in your quote.",
  },
  {
    q: "What if I have luggage or special items?",
    a: "You can choose a larger vehicle type such as an SUV or Van.",
  },
  {
    q: "Is airport pickup guaranteed?",
    a: "When you schedule in advance, your ride is guaranteed.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="w-full py-24 px-6 bg-white">
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center gap-12">
        <ScrollReveal className="text-center">
          <h2 className="text-[#12131C] text-3xl md:text-4xl font-bold font-['Space_Grotesk'] mb-4">
            Frequently asked questions
          </h2>
        </ScrollReveal>

        <div className="flex flex-col gap-4 w-full">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <ScrollReveal key={idx} delay={idx * 0.05}>
                <div className="bg-white rounded-2xl border border-[#D1D3D8] overflow-hidden transition-colors shadow-xs">
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="flex w-full items-center justify-between gap-4 p-6 text-left cursor-pointer group"
                    aria-expanded={isOpen}
                  >
                    <span className="text-[#12131C] text-base font-semibold font-['Space_Grotesk'] group-hover:text-[#4A5FD9] transition-colors pr-4">
                      {faq.q}
                    </span>
                    <span className={`flex size-7 shrink-0 items-center justify-center transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"}`}>
                      <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6 8L0 0H12L6 8Z" fill="#12131C"/>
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
                          <p className="text-slate-600 text-base font-['Inter'] leading-relaxed">
                            {faq.a}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
