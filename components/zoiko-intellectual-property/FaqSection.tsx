"use client";

import { useState } from "react";
import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "Can I use the Zoiko Rides logo?",
    answer:
      "Only as described in the Brand Identifiers & Trademarks section above, and only with permission for any commercial or co-branded use. Submit a request through the form on this page for anything outside routine editorial reference.",
  },
  {
    question: "Can I reuse screenshots from the Zoiko Rides app?",
    answer:
      "App screenshots are copyrighted content. Editorial or press use in an accurate, non-misleading context is generally fine; commercial reuse requires written permission.",
  },
  {
    question: "Does Zoiko Rides use open-source software?",
    answer:
      "Yes. The Third-Party Notices & Attribution table above lists the open-source and licensed services and libraries we rely on, along with their license type and attribution link.",
  },
  {
    question: "How do I report trademark or copyright misuse?",
    answer:
      "Use the Request Permission form above and select the relevant request type, or contact us through the Legal & Privacy links so the report reaches the right team.",
  },
  {
    question: "Can I register the Zoiko Rides name or logo as my own trademark?",
    answer:
      "No. Zoiko Rides™ is a registered trademark, and attempting to register it or a confusingly similar mark elsewhere is not permitted.",
  },
  {
    question: "Where can I find attribution requirements?",
    answer:
      "Attribution and licensing details for each third-party service or library are listed in the Third-Party Notices & Attribution table above.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-[#fbfcff] py-16 lg:py-[70px]">
      <ScrollReveal className="mx-auto flex w-full max-w-[900px] flex-col items-center gap-8 px-6 sm:px-10 lg:px-8">
        {/* Mobile heading (lg:hidden) */}
        <div className="flex w-full flex-col items-start gap-2 text-left lg:hidden">
          <span className="font-['Inter'] text-[13.6px] font-bold uppercase text-[#5b5ff5]">
            Section 8
          </span>
          <h2 className="font-['Inter'] text-[28.8px] font-extrabold leading-[34.56px] text-[#1a1a1a]">
            Frequently Asked
            <br />
            Questions
          </h2>
          <p className="max-w-[700px] pt-1 font-['Inter'] text-[17.6px] leading-[28.16px] text-[#666]">
            Common questions about brand usage, permissions, and intellectual
            property.
          </p>
        </div>

        {/* Desktop heading (hidden below lg) */}
        <h2 className="hidden w-full text-center font-['Space_Grotesk'] text-[28px] font-bold leading-[38px] text-[#111827] lg:block lg:text-[40px] lg:leading-[48px]">
          Frequently asked questions
        </h2>

        <div className="flex w-full flex-col gap-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="w-full overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white"
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(idx)}
                  className="flex w-full items-center justify-between gap-4 p-6 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-['Inter'] text-[16.8px] font-medium text-[#111827]">
                    {faq.question}
                  </span>
                  <span
                    className={`hidden shrink-0 transition-transform duration-200 lg:inline-block ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    <Image
                      src="/images/zoiko-intellectual-property/faq-chevron-icon.svg"
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                    />
                  </span>
                  <span
                    className={`inline-block shrink-0 font-['Inter'] text-2xl font-semibold text-[#5b5ff5] transition-transform duration-200 lg:hidden ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6">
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
