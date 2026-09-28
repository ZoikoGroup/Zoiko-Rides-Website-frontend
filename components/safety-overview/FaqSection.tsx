"use client";

import { useState } from "react";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface FaqItem {
  question: string;
  answer: string;
}

const relatedQuickLinks = [
  { label: "How it works", href: "/how-it-works" },
  { label: "Help", href: "/help-centre" },
  { label: "Rider support", href: "/rider-support" },
  { label: "Locations", href: "/locations" },
];

const faqs: FaqItem[] = [
  {
    question: "How does Zoiko Rides handle urgent safety?",
    answer:
      "Urgent safety has its own dedicated path, separate from general customer support. It attaches relevant live-trip context automatically and confirms only once the backend has actually acknowledged it, so you're never left guessing whether it went through.",
  },
  {
    question: "Is safety support separate from customer support?",
    answer:
      "Yes. Safety-critical issues are routed through a dedicated path with its own handling and response standards, independent of general support and non-emergency issue reporting.",
  },
  {
    question: "Does Zoiko Rides use AI for safety?",
    answer:
      "AI assists with triage and pattern detection, but safety-critical decisions go through human review. AI never has the final say on an incident outcome or an appeal.",
  },
  {
    question: "What information can be used during a safety incident?",
    answer:
      "Only the trip context relevant to the incident — pickup/dropoff, route, timestamps, and any evidence you or the other party provide. Access is scoped to what's needed to review the specific incident.",
  },
  {
    question: "How does accessibility fit into safety?",
    answer:
      "Accessibility is treated as a core mobility requirement, not an add-on. Assistance requirements you've set are factored into matching, pickup, and the safety experience itself.",
  },
  {
    question: "Can I report a non-emergency issue here?",
    answer:
      "Yes. Lost items, fare disputes, service quality, and accessibility feedback are handled through the non-emergency reporting path, kept separate from urgent safety escalation.",
  },
  {
    question: "Does Zoiko Rides guarantee safety?",
    answer:
      "No system can guarantee safety. What we commit to is designing safety into every stage of the ride, preserving evidence, supporting human review, and being transparent about what each safety path actually does.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-white py-16 sm:py-[70px]">
      <ScrollReveal className="mx-auto flex w-full max-w-[1760px] flex-col items-center gap-3.5 px-6 sm:px-10 lg:px-[140px]">
        <span className="font-['Space_Grotesk'] text-[13px] font-semibold uppercase tracking-[0.26px] text-[#6b6e76]">
          Questions
        </span>
        <h2 className="font-['Space_Grotesk'] text-[32px] font-bold leading-tight tracking-[-0.38px] text-[#12131c] lg:text-[40px] lg:leading-[42.56px]">
          Safety, answered
        </h2>

        <div className="flex w-full max-w-[966px] flex-col pt-4 pb-2">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question} className="border-b border-[#e4e2db]">
                <button
                  type="button"
                  onClick={() => toggleAccordion(idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-[22px] text-left transition-colors hover:text-[#2457ff]"
                >
                  <span className="font-['Space_Grotesk'] text-base font-semibold tracking-[-0.16px] text-[#12131c]">
                    {faq.question}
                  </span>
                  <span
                    className={`shrink-0 font-['Inter'] text-xl text-[#2457ff] transition-transform duration-200 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>

                {isOpen && (
                  <div className="max-w-[760px] pb-[22px]">
                    <p className="font-['Inter'] text-[15px] leading-relaxed text-[#5a5c6b]">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex w-full max-w-[966px] flex-col items-start gap-3 border-t border-[#e4e2db] pt-6 lg:hidden">
          <span className="font-['Space_Grotesk'] text-[13px] font-semibold uppercase tracking-[0.26px] text-[#6b6e76]">
            Related
          </span>
          <div className="grid w-full grid-cols-2 gap-2">
            {relatedQuickLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="rounded-xl border border-[#e4e2db] px-4 py-4 text-center font-['Inter'] text-sm font-semibold text-[#12131c] transition-colors hover:border-[#2457ff] hover:text-[#2457ff]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
