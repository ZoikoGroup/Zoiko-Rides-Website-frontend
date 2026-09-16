"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "Do I need to re-enter my needs on every ride?",
    answer:
      "No. Save them once as a persistent preference, or set them for a single ride — either way, they carry through matching and any reassignment.",
  },
  {
    question: "What happens if nothing matches my requirement?",
    answer:
      "We tell you honestly rather than silently downgrading your request. You'll see the true status and can choose to wait for a match, adjust your requirement, or check an ETA where your market supports it.",
  },
  {
    question: "Who can see my accessibility information?",
    answer:
      "Only the driver matched to your ride sees what's needed to fulfill it, and only for as long as the trip requires. It's never shared with other riders or used for anything beyond matching and safety.",
  },
  {
    question: "Does this page determine what vehicles or extra time are available?",
    answer:
      "No. Availability is set by your local market and fleet configuration. This page controls how your needs are captured and matched — not what's technically available where you are.",
  },
];

export default function AccessibilityFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-white py-16 sm:py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-12 px-6 sm:px-10 lg:px-[140px]">
        {/* Header */}
        <div className="flex max-w-[720px] flex-col items-center gap-3 text-center">
          <span className="font-['Inter'] text-[13px] font-semibold uppercase tracking-[0.78px] text-[#2457ff]">
            Questions
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-[-0.4px] text-[#12131c] sm:text-4xl md:text-[40px] md:leading-[46px]">
            Frequently asked
          </h2>
        </div>

        {/* Accordion List */}
        <div className="flex w-full max-w-[992px] flex-col border-t border-[#e4e2dc]">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question} className="border-b border-[#e4e2dc]">
                <button
                  type="button"
                  onClick={() => toggleAccordion(idx)}
                  className="flex w-full items-center justify-between gap-4 py-[22px] text-left transition-colors hover:text-[#2457ff]"
                  aria-expanded={isOpen}
                >
                  <span className="font-['Inter'] text-base font-semibold text-[#12131c]">
                    {faq.question}
                  </span>
                  <span
                    className={`shrink-0 font-['Inter'] text-[20px] font-semibold text-[#2457ff] transition-transform duration-200 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>

                {isOpen && (
                  <div className="max-w-[760px] pb-[22px]">
                    <p className="font-['Inter'] text-[14.5px] leading-[22.48px] text-[#5a5c6b]">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </ScrollReveal>
    </section>
  );
}
