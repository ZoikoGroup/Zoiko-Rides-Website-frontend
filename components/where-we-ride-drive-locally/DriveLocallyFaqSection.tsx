"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FAQS = [
  {
    question: "How long does the onboarding process take?",
    answer:
      "Most drivers complete onboarding within a few days once all required documents are submitted. The timeline depends on how quickly documents are verified and background screening is completed in your area.",
  },
  {
    question: "Do I need to own my vehicle?",
    answer:
      "You can drive your own vehicle or drive through a fleet partner who provides vehicles. Vehicle requirements apply in either case.",
  },
  {
    question: "What if I have prior convictions or violations?",
    answer:
      "Background screening requirements follow local regulations. Minor violations may not necessarily disqualify you. Each application is reviewed based on local legal standards.",
  },
  {
    question: "Can I drive for other platforms while driving with Zoiko Rides?",
    answer:
      "Yes. As an independent driver, you're free to drive on other platforms. There are no exclusivity requirements.",
  },
  {
    question: "What happens if my application is rejected?",
    answer:
      "If your application is not approved, we will provide clear details regarding the reason. Depending on the criteria, you may be eligible to reapply in the future once any issues are resolved.",
  },
  {
    question: "Is being a driver employee status or independent contractor?",
    answer:
      "Zoiko Rides drivers operate as independent contractors or through independent fleet partners. You have complete autonomy over your schedule, working hours, and how much you earn.",
  },
];

export function DriveLocallyFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="bg-[#f8f9fa] py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 font-['Space_Grotesk'] sm:text-4xl leading-[48px]">
              Frequently asked questions
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-12 space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <ScrollReveal key={faq.question} delay={index * 0.05}>
                <div className="overflow-hidden rounded-2xl bg-white outline outline-1 outline-offset-[-1px] outline-stone-200 shadow-sm">
                  <button
                    type="button"
                    onClick={() => toggleAccordion(index)}
                    className="flex w-full items-center justify-between p-6 text-left focus:outline-none cursor-pointer"
                  >
                    <span className="text-base font-semibold text-gray-900 font-['Space_Grotesk']">
                      {faq.question}
                    </span>
                    <span className="ml-4 flex size-5 shrink-0 items-center justify-center text-gray-700">
                      <svg
                        className={`size-5 transform transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pt-0 text-sm leading-6 text-stone-600 font-['Inter']">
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
