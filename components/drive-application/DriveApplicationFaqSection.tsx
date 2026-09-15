"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FAQS = [
  {
    question: "How do I apply to drive?",
    answer:
      "Review the current Requirements page for your approved market, start the Application, complete the steps the onboarding process asks for, submit, and follow the authoritative status shown in your application. You can save and resume at any time.",
  },
  {
    question: "What documents do I need?",
    answer:
      "Typically you will need a valid driver's license, proof of insurance, vehicle registration, background check consent, and any specific local permits or vehicle inspection certificates required in your municipality.",
  },
  {
    question: "Does submitting my application mean I can drive?",
    answer:
      "No. Submitting your application initiates the verification process. You become eligible and ready to drive only after all identity, background, vehicle, and regulatory requirements are fully verified and approved.",
  },
  {
    question: "Can everyone apply?",
    answer:
      "Anyone meeting minimum local legal driving age, valid licensing tenure, eligible vehicle standards, and clean driving/background history may apply in active operational markets.",
  },
  {
    question: "How long does it take to get approved?",
    answer:
      "Most background checks and document verifications are completed within 1 to 3 business days, depending on local regulatory processing and verification turnaround times.",
  },
  {
    question: "What if I have a question during the application?",
    answer:
      "You can pause your application at any step and resume later. Dedicated driver onboarding support is available through our support center and in-app assistance.",
  },
];

export function DriveApplicationFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#F8FAFC] py-16 sm:py-24 overflow-hidden border-b border-stone-200/60">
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
