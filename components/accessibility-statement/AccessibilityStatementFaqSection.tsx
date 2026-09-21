"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Plus } from "lucide-react";

const FAQ_ITEMS = [
  {
    question: "Are Zoiko Rides accessible?",
    answer:
      "Accessibility depends on the specific need and what's available for your booking and market — see Assistance in rides above rather than a single yes/no answer.",
  },
  {
    question: "Is the app or website WCAG compliant?",
    answer:
      "We design against modern accessibility standards (including WCAG 2.1 AA criteria) across keyboard navigation, contrast, and screen reader semantics. However, we do not claim formal compliance until third-party verified audit reports are completed and published under Evidence & conformance.",
  },
  {
    question: "Does the app work with screen readers?",
    answer:
      "Yes, our mobile apps and web platform are engineered to support standard screen readers (VoiceOver, TalkBack, NVDA, and JAWS) through semantic HTML, ARIA landmarks, and dynamic live region status announcements.",
  },
  {
    question: "How do I report an accessibility issue?",
    answer:
      "Use the Report a barrier form above on this page. If your concern is urgent or involves immediate passenger/driver safety, please use the dedicated Urgent Safety channel instead.",
  },
  {
    question: "What accessibility issues do you already know about?",
    answer:
      "All confirmed material accessibility barriers are actively cataloged and displayed in the Known barriers section above. Any active barrier will include context and verified workarounds whenever available.",
  },
];

export function AccessibilityStatementFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="w-full bg-white border-b border-stone-200 py-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col items-center gap-8">
        <ScrollReveal className="w-full max-w-[760px] flex flex-col items-center text-center gap-2.5">
          <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
            FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-tight sm:leading-10">
            Common accessibility questions
          </h2>
        </ScrollReveal>

        <div className="w-full max-w-[792px] divide-y divide-stone-200">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <ScrollReveal
                key={item.question}
                delay={idx * 0.04}
                className="py-4 flex flex-col justify-start items-start gap-2.5"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full flex justify-between items-center text-left py-1 group cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-zinc-900 text-base font-bold font-['Inter'] leading-6 group-hover:text-blue-600 transition-colors pr-4">
                    {item.question}
                  </span>
                  <span
                    className={`size-6 rounded-full flex items-center justify-center text-gray-500 group-hover:text-blue-600 transition-transform duration-200 shrink-0 ${
                      isOpen ? "rotate-45" : "rotate-0"
                    }`}
                  >
                    <Plus className="size-4" />
                  </span>
                </button>
                {isOpen && (
                  <div className="pt-1 pb-2 pr-6">
                    <p className="text-gray-600 text-sm font-normal font-['Inter'] leading-6">
                      {item.answer}
                    </p>
                  </div>
                )}
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
