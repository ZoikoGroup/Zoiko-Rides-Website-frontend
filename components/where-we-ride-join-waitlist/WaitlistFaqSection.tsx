"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FAQS = [
  {
    q: "What does joining the waitlist mean?",
    a: "Joining the waitlist records your interest in Zoiko Rides in your area. It is not a queue position and does not guarantee access when we launch.",
  },
  {
    q: "When will Zoiko Rides launch in my area?",
    a: "We announce availability by area as requirements are confirmed. When we have relevant news for the area you listed, we'll reach out using the contact details you provided.",
  },
  {
    q: "Can I ride now?",
    a: "Zoiko Rides is only available in supported launch markets. Check current coverage to see whether your area is already served.",
  },
  {
    q: "Do I get priority if I join early?",
    a: "No. Joining the waitlist does not provide priority access, early access, or any guaranteed spot.",
  },
  {
    q: "Will this create a Zoiko Rides account for me?",
    a: "No. We won't create a rider account. When availability opens in your area, you can sign up normally.",
  },
  {
    q: "What information do you collect?",
    a: "Only what's needed for this interest request: your email address and your area of interest, plus your marketing preference if you choose to opt in.",
  },
  {
    q: "Will I get marketing emails?",
    a: "Only if you opt in. Marketing updates are optional and separate from your interest request, and you can change that preference anytime.",
  },
  {
    q: "Can I change or remove my information?",
    a: "Yes. You can update your contact preferences or remove your interest anytime through our privacy center.",
  },
];

export function WaitlistFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="w-full bg-[#FBFCFF] px-6 py-20 lg:px-36">
      <div className="mx-auto flex w-full max-w-[900px] flex-col items-center gap-8">
        <ScrollReveal className="text-center">
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-[48px] text-gray-800 md:text-4xl">
            Frequently asked questions
          </h2>
        </ScrollReveal>

        <div className="flex w-full flex-col gap-4">
          {FAQS.map((faq, idx) => {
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
                    <span
                      className={`flex size-7 shrink-0 items-center justify-center transition-transform duration-300 ${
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
