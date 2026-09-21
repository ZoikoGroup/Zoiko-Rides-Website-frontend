"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FAQS = [
  {
    question: "Where do I see what each cookie actually does?",
    answer:
      "Cookies owns that disclosure — see the Cookies page. This page only controls your preference, it doesn't redefine the facts.",
  },
  {
    question: "Will my choice apply on my other devices?",
    answer:
      "Preference scope explains where choices apply. By default, preferences are stored locally on your current device and browser unless account-level sync is explicitly supported and enabled.",
  },
  {
    question: "Why don't I see \"Accept All\" and \"Reject All\" as one big choice?",
    answer:
      "Choices are organized purpose by purpose to ensure clear, informed control without deceptive default patterns or artificial nudge designs.",
  },
  {
    question: "What happens if I don't see \"Saved\" after clicking Save?",
    answer:
      "If the save confirmation is not received or the request times out, your status will remain unsaved or unknown. We recommend refreshing to confirm the state before retrying.",
  },
  {
    question: "How is this different from Privacy?",
    answer:
      "The Privacy Policy describes how Zoiko Rides collects and processes your personal data across the whole platform, while Cookie Settings specifically manages consent for optional client-side tracking and cookies.",
  },
];

export function CookieSettingsFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="w-full bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto flex flex-col items-center gap-2.5">
            <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
              FAQ &amp; related
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-8">
              Common questions
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-10 max-w-[760px] mx-auto divide-y divide-stone-200">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <ScrollReveal key={faq.question} delay={index * 0.05}>
                <div className="py-4">
                  <button
                    type="button"
                    onClick={() => toggleAccordion(index)}
                    className="flex w-full items-center justify-between text-left focus:outline-none cursor-pointer"
                  >
                    <span className="text-base font-bold text-zinc-900 font-['Inter'] leading-6 pr-4">
                      {faq.question}
                    </span>
                    <span className="flex size-5 shrink-0 items-center justify-center text-gray-600">
                      <svg
                        className={`size-4 transform transition-transform duration-200 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pt-2 text-sm leading-5 text-gray-600 font-['Inter'] max-w-[660px]">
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
