"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FAQS = [
  {
    question: "What happens if I feel unsafe during a ride?",
    answer:
      "You can message or call our support team directly from the app. They'll help immediately. In an emergency, you can also contact local police (911 in the US). Your safety is our first priority.",
  },
  {
    question: "How are drivers verified?",
    answer:
      "All drivers verify their identity, pass government background checks, and submit vehicle safety inspection and registration documents before joining Zoiko.",
  },
  {
    question: "Can I share my ride with someone I trust?",
    answer:
      "Yes! You can share your real-time ride route, driver details, and live ETA with friends or family with one tap from the app.",
  },
  {
    question: "What if I have a safety concern after my ride?",
    answer:
      "You can file a safety report through the app or contact our 24/7 safety team anytime. We review and investigate all reports.",
  },
  {
    question: "How long is my location data kept?",
    answer:
      "Granular location tracking data is retained only as long as necessary for the trip, safety records, and regulatory requirements, after which it is deleted.",
  },
  {
    question: "Is Zoiko covered by insurance?",
    answer:
      "Yes, every eligible ride is protected by commercial liability insurance coverage in accordance with local regulations.",
  },
  {
    question: "Who can access my safety data?",
    answer:
      "Safety data is strictly restricted to our verified safety and compliance teams and authorized law enforcement upon legal request.",
  },
  {
    question: "What happens if I report a safety issue?",
    answer:
      "Our safety team immediately opens an investigation, contacts the involved parties if needed, and takes appropriate action including temporary or permanent driver suspension when standards are breached.",
  },
];

export function SafetyFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="bg-zinc-50/70 py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <h2 className="text-3xl font-bold text-zinc-900 sm:text-4xl font-sans">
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
                    className="flex w-full items-center justify-between p-5 text-left text-base font-semibold text-zinc-900 hover:text-brand-blue font-sans"
                  >
                    <span>{faq.question}</span>
                    <span className="ml-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 text-sm leading-relaxed text-zinc-600 font-sans">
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
