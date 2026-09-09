"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FAQS = [
  {
    question: "What vehicles can I use with Zoiko?",
    answer:
      "Vehicle eligibility depends on your market and the ride products available. Generally, you can use sedans, SUVs, minivans, and other passenger vehicles that meet our condition and safety standards. Check the requirements for your specific city to see which vehicles qualify.",
  },
  {
    question: "Do vehicle requirements vary by city?",
    answer:
      "Yes, vehicle age limits, emissions rules, licensing regulations, and inspection guidelines vary based on local municipal and regional transport authorities.",
  },
  {
    question: "Do I need to own my vehicle?",
    answer:
      "No, you do not need to own your vehicle outright. You can drive a personally owned car, a leased or authorized vehicle with valid permission, or an assigned vehicle through our fleet partners.",
  },
  {
    question: "What documents are required?",
    answer:
      "Standard required documents include valid vehicle registration matching vehicle details, proof of active commercial or rideshare insurance, and any market-specific roadworthiness certificates or permits.",
  },
  {
    question: "Does my vehicle need an inspection?",
    answer:
      "Inspection requirements depend on your operating city. Where required by local laws, an official safety or roadworthiness inspection certificate must be uploaded during onboarding.",
  },
  {
    question: "Can I drive using a fleet vehicle?",
    answer:
      "Yes, where fleet partnerships are available in your market, you can drive an approved fleet-provided vehicle and receive full maintenance and insurance support.",
  },
  {
    question: "What happens after I submit my vehicle information?",
    answer:
      "Our onboarding and compliance team will review your submitted vehicle specifications and documents. Once verified and approved, your vehicle will be ready for eligible trips.",
  },
  {
    question: "How do I update my vehicle after onboarding?",
    answer:
      "You can easily add new vehicles, update renewal documents, or switch vehicles anytime through your Driver App profile or partner dashboard.",
  },
];

export function VehiclesFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-gray-50/90 py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            Frequently asked questions
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-10 space-y-3">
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
                  <span className="text-base font-semibold text-brand-navy">{faq.question}</span>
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
                        <p className="text-sm leading-relaxed text-brand-navy/70">{faq.answer}</p>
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
