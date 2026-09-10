"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FAQS = [
  {
    question: "How can my fleet partner with Zoiko?",
    answer:
      "Check partnership availability in your market first. If available, you'll go through a qualification process where we review your organization, operating licenses, insurance, service footprint, and technical requirements. Once approved, you'll choose a technical model (integrated API, managed tools, or hybrid) and onboard your drivers and vehicles.",
  },
  {
    question: "Which markets support fleet partnerships?",
    answer:
      "Fleet partnerships are available in select regions subject to local transport regulations and commercial demand. Enter your region in the market availability checker above to see if applications are currently open in your city.",
  },
  {
    question: "Can we integrate our dispatch system?",
    answer:
      "Yes, Zoiko offers API and Webhook-based integration as well as pre-built connectors for popular dispatch and fleet management platforms, subject to market eligibility.",
  },
  {
    question: "What are managed fleet tools?",
    answer:
      "Managed fleet tools provide fleet operators with Zoiko's intuitive web console and mobile tools to manage driver onboarding, vehicle compliance, job dispatching, earnings settlements, and service quality.",
  },
  {
    question: "What onboarding documents are required?",
    answer:
      "Required documents typically include business registration, operating licences/permits, commercial vehicle insurance, driver identity verification, and vehicle safety inspection certificates.",
  },
  {
    question: "How do partner settlements work?",
    answer:
      "Settlement statements detail earnings calculated from trips according to market rates and adjustments. Payments are processed regularly into your designated business bank account.",
  },
  {
    question: "How does partner quality work?",
    answer:
      "Zoiko monitors operational metrics such as driver reliability, vehicle quality, safety incidents, and accessibility compliance to ensure service excellence across the network.",
  },
  {
    question: "How do existing partners sign in?",
    answer:
      "Existing partners can access the Zoiko Fleet Portal via the sign-in link on the header using their registered corporate credentials.",
  },
];

export function FleetFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="bg-zinc-50/70 py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <h2 className="text-3xl font-bold text-zinc-900 sm:text-4xl">
            Frequently asked questions
          </h2>
        </ScrollReveal>

        <div className="mt-12 space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <ScrollReveal key={faq.question} delay={idx * 0.04}>
                <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white transition-colors">
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    className="flex w-full items-center justify-between p-5 text-left text-base font-semibold text-zinc-900 hover:text-brand-blue"
                  >
                    <span>{faq.question}</span>
                    <span className="ml-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 text-sm leading-relaxed text-zinc-600">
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
