"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "Does coverage guarantee I can request a ride?",
    answer:
      "No. Coverage means a location falls within a published operating zone. Actual ride availability, service level, price and ETA depend on real-time driver supply and are confirmed only through the quote / booking flow.",
  },
  {
    question: 'What does "limited coverage" mean?',
    answer:
      "Limited coverage means a zone is served but with reduced hours, fewer available ride types, or lower vehicle density than fully published areas. Where this applies, it is shown directly in the coverage checker results.",
  },
  {
    question: "Can my address be on the border of a service area?",
    answer:
      "Yes. Coverage boundaries follow mapped zone edges rather than street-level detail, so addresses near a boundary can fall just inside or just outside a zone. Use the coverage checker above to confirm your exact address.",
  },
  {
    question: "How often do you update coverage information?",
    answer:
      "We review published coverage on a regular cycle and update it immediately whenever a market status changes, such as a new expansion launch, a boundary adjustment, or a temporary service pause.",
  },
  {
    question: "What if I'm outside all published areas?",
    answer:
      "You can still sign up in our app to be notified when service launches near you. Expansion timing depends on operational readiness, so we don't publish exact launch dates until a market is ready to go live.",
  },
  {
    question: "Is airport service included in regular coverage?",
    answer:
      "Airport pickup and drop-off can be subject to additional local authority permits and designated pickup zones. Where this differs from general city coverage, it is called out separately in the location results.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="w-full bg-white py-14 sm:py-16 lg:py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-8 px-[56px] sm:px-10 lg:px-[140px]">
        <div className="flex w-full flex-col items-start gap-2 text-left lg:items-center lg:text-center">
          <h2 className="font-['Space_Grotesk'] text-[32px] font-bold leading-[51.2px] text-[#1a1d29] sm:text-4xl md:text-[40px] md:leading-[48px] lg:text-[#111827]">
            Frequently asked questions
          </h2>
          <p className="max-w-[700px] font-['Inter'] text-base leading-[25.6px] text-[#666]">
            Answers to common questions about our coverage and service areas.
          </p>
        </div>

        <div className="flex w-full flex-col gap-6 lg:gap-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="w-full overflow-hidden rounded-[12px] border-2 border-[#d1d3d8] bg-white lg:rounded-2xl lg:border lg:border-[#e5e7eb]"
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 p-8 text-left transition-colors hover:text-[#4a5fd9] lg:p-6"
                >
                  <span className="font-['Space_Grotesk'] text-[15px] font-semibold leading-[24px] text-[#1a1d29] lg:font-['Inter'] lg:text-base lg:leading-normal lg:text-[#111827]">
                    {faq.question}
                  </span>
                  <span className="relative flex shrink-0 items-center justify-center">
                    <span
                      className={`font-['Space_Grotesk'] text-[20px] font-semibold leading-[32px] text-[#4a5fd9] transition-transform duration-200 lg:hidden ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                      ▼
                    </span>
                    <span
                      className={`hidden text-2xl font-normal leading-none text-[#111827] transition-transform duration-200 lg:block ${
                        isOpen ? "rotate-45 text-[#4a5fd9]" : ""
                      }`}
                    >
                      +
                    </span>
                  </span>
                </button>

                {isOpen && (
                  <div className="px-8 pb-8 lg:px-6 lg:pb-6">
                    <p className="font-['Inter'] text-sm leading-7 text-[#666] sm:text-base">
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
