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
    question: "What does \"local ride\" mean?",
    answer:
      "A local ride is a trip requested and completed within a currently published service area, as opposed to an airport trip or a journey that crosses service boundaries.",
  },
  {
    question: "If my journey is in the coverage area, is a car guaranteed?",
    answer:
      "No. Being inside a published service area means the journey is eligible, not that a driver is guaranteed. Ride options, price and live availability are confirmed in the ride flow.",
  },
  {
    question: "How do I know what the ride will cost?",
    answer:
      "You'll see all eligible ride types and a signed price before you confirm anything, based on your exact pickup and destination.",
  },
  {
    question: "Can I schedule a ride in advance?",
    answer:
      "Yes, in select areas and markets. The app shows the scheduling option when it's available for your journey.",
  },
  {
    question: "Is an airport trip handled the same as a local ride?",
    answer:
      "No. Airport trips follow separate pickup/dropoff rules — see our Airports guide for complete details.",
  },
  {
    question: "How do I request accessibility or assistance?",
    answer:
      "You can add accessibility needs, assistive devices, or communication preferences when you confirm your ride request.",
  },
  {
    question: "What if my area isn't currently served?",
    answer:
      "Use the coverage checker above to confirm whether your pickup and destination are within a currently published service area before you request a ride.",
  },
  {
    question: "Who are the drivers and what if they're from a partner fleet?",
    answer:
      "All drivers, whether directly with us or from a partner fleet, complete the same background checks, vehicle inspections and safety standards.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="order-9 w-full bg-[#fbfcff] py-16 lg:order-7 lg:py-[84px]">
      <ScrollReveal className="mx-auto flex w-full max-w-[900px] flex-col items-start gap-8 px-6 sm:px-10 lg:gap-8 lg:px-8">
        <h2 className="w-full text-center font-['Space_Grotesk'] text-[28px] font-bold leading-[38px] text-[#111827] lg:text-[40px] lg:leading-[48px]">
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
                  <span className="font-['Space_Grotesk'] text-[16.8px] font-semibold text-[#111827]">
                    {faq.question}
                  </span>
                  <span
                    className={`shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    <Image
                      src="/images/where-we-ride-ride-locally/faq-chevron-icon.svg"
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                    />
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6">
                    <p className="font-['Inter'] text-[15px] leading-[23px] text-[#6b7280]">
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
