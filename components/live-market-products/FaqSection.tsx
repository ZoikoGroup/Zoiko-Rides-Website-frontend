"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: "Does \"live\" mean a car is available right now?",
    answer:
      "No. \"Live\" indicates the ride product family is authorized and market-enabled in the Riverside Metro service registry. Real-time vehicle availability, driver proximity, and live ETAs are calculated only when you enter specific pickup and drop-off locations.",
  },
  {
    question: "Why don't I see a price or ETA here?",
    answer:
      "This catalog provides architectural capability facts and typical vehicle configurations. Live upfront pricing and estimated arrival times depend on trip distance, current traffic conditions, and local driver supply at the time of your request.",
  },
  {
    question: "Are all these products available for every trip?",
    answer:
      "Availability varies based on pickup location, time of day, and driver distribution. Specialized options like Accessible WAV or Scheduled rides require advance notice or specific operational parameters.",
  },
  {
    question: "What if my market isn't shown here?",
    answer:
      "Zoiko Rides introduces coverage on a market-by-market basis to maintain service standards. If your city is not yet live, you can explore our Locations directory or join our regional waitlist to be notified when services launch.",
  },
  {
    question: "How is this different from Compare ride options?",
    answer:
      "Live market products presents the catalog of what has been enabled for this region. Compare ride options is the real-time trip planner that queries active drivers and computes confirmed quotes for your exact journey.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="bg-stone-100 py-20 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal className="flex flex-col items-center gap-2 pb-10 text-center">
          <span className="font-heading text-xs font-semibold uppercase tracking-wider text-zinc-500">
            QUESTIONS
          </span>
          <h2 className="font-heading text-3xl font-bold text-zinc-900 sm:text-4xl">
            Ride options, answered
          </h2>
        </ScrollReveal>

        <div className="mx-auto max-w-4xl divide-y divide-stone-200 border-t border-b border-stone-200">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <ScrollReveal key={faq.question} delay={idx * 0.05}>
                <div className="py-5">
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    className="flex w-full items-center justify-between text-left transition hover:opacity-80"
                    aria-expanded={isOpen}
                  >
                    <span className="font-sans text-base font-bold text-zinc-900 pr-4">
                      {faq.question}
                    </span>
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                      {isOpen ? (
                        <Minus className="size-4" />
                      ) : (
                        <Plus className="size-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pt-3 pb-2 text-sm leading-relaxed text-zinc-600 font-sans">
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
