"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FAQS = [
  {
    question: "Can I apply in my market?",
    answer:
      "Applications are currently open and actively reviewed in the San Francisco Bay Area. If your operation is based in another market, you can reach out through our Partnerships desk to register interest and be notified as intake opens in your region.",
  },
  {
    question: "What do I need before I start?",
    answer:
      "You only need your registered organization details, operating footprint, approximate fleet and driver counts, current dispatch method, and primary contact details. You do not need licence numbers, tax IDs, driver rosters, or document uploads at this stage.",
  },
  {
    question: "Which partnership path fits us?",
    answer:
      "Select Fleet Operator if you run vehicles and drivers directly. Select Transport Partner if you provide regulated or specialized transportation services. Select Technical Integration if you build or offer dispatch and fleet software. If you're unsure, select 'Not sure' and we'll help assess fit.",
  },
  {
    question: "What happens to the information I submit?",
    answer:
      "Your answers are reviewed by our partnership team solely to evaluate commercial fit and regional regulatory readiness. We do not sell or share your data with external third parties.",
  },
  {
    question: "Can I save and return later?",
    answer:
      "Your answers stay in your active browser session until you submit. The form is designed to take only 5–10 minutes to complete. Refreshing or closing your window before submission may clear your unsaved responses.",
  },
  {
    question: "What happens after I submit?",
    answer:
      "Our team conducts an initial review within 2 to 3 business days. If there is a strong alignment with regional demand, a partnership representative will reach out to schedule an operational walkthrough and outline onboarding requirements.",
  },
  {
    question: "Does submitting mean we’re approved?",
    answer:
      "No. Submitting this qualification form does not approve or activate a partnership, nor does it guarantee a commercial agreement. It is an initial qualification step prior to formal document verification and contract execution.",
  },
];

export function FleetApplicationFaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="bg-white py-20 lg:py-24 border-t border-zinc-100">
      <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <ScrollReveal className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#0F172A] leading-[48px]">
            Frequently asked questions
          </h2>
        </ScrollReveal>

        {/* 7 Accordion Items */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <ScrollReveal key={faq.question} delay={idx * 0.04}>
                <div className="rounded-2xl border border-zinc-200/90 bg-white transition-all overflow-hidden shadow-xs hover:border-zinc-300">
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    className="flex w-full items-center justify-between p-6 text-left cursor-pointer"
                  >
                    <span className="text-base sm:text-lg font-bold font-heading text-[#0F172A] pr-4">
                      {faq.question}
                    </span>
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-600 transition-transform duration-200 ${
                        isOpen ? "rotate-180 bg-blue-50 text-[#2457FF]" : ""
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="border-t border-zinc-100 px-6 pt-3 pb-6 text-sm sm:text-base text-zinc-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
