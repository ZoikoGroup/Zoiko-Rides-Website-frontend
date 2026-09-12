"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FAQS = [
  {
    question: "Who is this support page for?",
    answer:
      "This page is dedicated to active, approved fleet operators, transport partners, dispatch managers, and technical integration teams. For rider or single-driver support, please visit their respective support centres.",
  },
  {
    question: "What if I have an urgent safety issue?",
    answer:
      "Safety-critical issues should be reported immediately using our dedicated 24/7 Safety Reporting channel above or through the in-app emergency assistance button for real-time escalation.",
  },
  {
    question: "What is the expected response time?",
    answer:
      "Urgent operational and safety items receive immediate priority 24/7. Technical, API, settlement, and compliance tickets are typically acknowledged and processed within standard business SLA windows (often within 2–4 hours).",
  },
  {
    question: "How should I report API or integration issues?",
    answer:
      "Select the Integration & API support topic, provide your partner tenant ID, affected endpoint URLs, webhook IDs, and relevant error timestamps or payload excerpts.",
  },
  {
    question: "How do earnings, settlements and payouts work?",
    answer:
      "Settlements and partner remittances are processed on predefined payout cycles. Detailed breakdowns, statement references, and dispute mechanisms are available in your partner portal.",
  },
  {
    question: "Can I appeal a quality consequence or status decision?",
    answer:
      "Yes. If your fleet or driver is subject to a quality or SLA firewall consequence, you can submit an appeal ticket with telemetry logs, dashcam footage, or supporting evidence for formal review.",
  },
  {
    question: "I am not yet a partner—where do I start?",
    answer:
      "Prospective partners can submit an initial onboarding enquiry on our Fleet Enquiries page or review partnership requirements on the Transport Partners overview page.",
  },
];

export function PartnerSupportFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#F8FAFC] py-16 sm:py-24 border-t border-stone-200/70">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col items-center gap-10">
        {/* Header */}
        <ScrollReveal className="flex flex-col items-center text-center gap-2">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-zinc-900 leading-tight">
            Frequently asked questions
          </h2>
        </ScrollReveal>

        {/* FAQ Accordion Box */}
        <ScrollReveal delay={0.08} className="w-full max-w-[900px] bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-stone-200 overflow-hidden shadow-xs divide-y divide-stone-200">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={faq.question} className="p-6 transition-colors">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="text-base sm:text-lg font-bold font-heading text-zinc-900 group-hover:text-blue-600 transition-colors">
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
