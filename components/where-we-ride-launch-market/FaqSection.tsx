"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FAQS = [
  {
    question: "Where is Zoiko Rides launching?",
    answer:
      "Zoiko Rides is launching in its first approved market. The launch market status means service is generally available in approved operating zones within the market. Check the coverage map for the specific zones currently served.",
  },
  {
    question: "What services are available at launch?",
    answer:
      "At launch we offer on-demand rides for riders, driving opportunities for drivers, managed mobility for fleet operators, enterprise travel for teams, wheelchair-accessible vehicles, and scheduled rides. Availability of each may vary by operating zone and time.",
  },
  {
    question: "Can I drive with Zoiko Rides in this market?",
    answer:
      "Yes. Driver applications are open in the launch market. Open the Driver app or visit the Start Driving page to begin your application. Requirements and onboarding steps are available in the Driver Resources section.",
  },
  {
    question: "Is wheelchair-accessible transport available?",
    answer:
      "Yes. Wheelchair-accessible vehicles (WAV) are part of the launch service offering where supply is available. Select the Accessible option when requesting your ride to be matched with a suitable vehicle.",
  },
  {
    question: "How do I request a ride?",
    answer:
      "Open the Zoiko Rides app, enter your pickup and destination, and you'll see available ride options in your area. Ride now or schedule ahead. If a driver is available, you'll be matched immediately.",
  },
  {
    question: "What happens if service is unavailable in my area?",
    answer:
      "If your location isn't yet covered, you can join the waitlist to be notified when service expands to your area. We're actively working to grow coverage across the launch market and beyond.",
  },
];

export function LaunchMarketFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <ScrollReveal>
          <h2 className="text-center text-3xl font-bold text-brand-navy sm:text-4xl">
            Frequently asked questions
          </h2>
        </ScrollReveal>

        <ScrollReveal
          delay={0.1}
          className="mt-10 divide-y divide-brand-navy/10 rounded-2xl border border-brand-navy/10"
        >
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-brand-navy/5"
                >
                  <span className="font-semibold text-brand-navy">
                    {faq.question}
                  </span>
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center text-brand-blue">
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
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
                      <p className="px-6 pb-5 text-sm text-brand-navy/60 leading-6">
                        {faq.answer}
                      </p>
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
