"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: "Do I need to own a vehicle to drive with Zoiko Rides?",
    answer:
      "No. You do not need personal vehicle ownership to drive on our platform in every case. In markets with participating independent fleet partners, you may connect with a fleet that provides an approved vehicle. Furthermore, you can begin the driver onboarding process and complete background screening before adding any vehicle details.",
  },
  {
    question: "Can a fleet provide a vehicle?",
    answer:
      "Yes, where fleet partner programs are published and active in your market. Independent fleet owners operating on the Zoiko platform can assign an eligible commercial vehicle to your driver profile once independent arrangements (rental terms, deposit, or shift schedules) are agreed upon directly between you and the fleet.",
  },
  {
    question: "Can I start my application before I have a vehicle?",
    answer:
      "Absolutely. You can create your driver account, submit identity documents, and complete all required background and safety screenings first. Once approved, you can attach an eligible personal or fleet-provided vehicle at any time before final account activation.",
  },
  {
    question: "Does Zoiko Rides provide rentals, leases or financing?",
    answer:
      "No. Zoiko Rides does not directly rent, lease, sell, or finance vehicles. Any vehicle access pathways are arranged independently with third-party licensed fleet operators or transport partners participating in your regional market.",
  },
  {
    question: "Why are vehicle options different by market?",
    answer:
      "Vehicle options and programs vary based on local municipal transportation regulations, state licensing requirements, local commercial fleet availability, and regional insurance standards. We only show options that are currently verified and compliant in your specific city.",
  },
  {
    question: "What if no vehicle option is available where I live?",
    answer:
      "If your market does not currently have published fleet options, you will need an eligible personal vehicle meeting local requirements to drive. You can also sign up for email notifications to receive an update as soon as new vehicle-access programs or fleets launch in your area.",
  },
  {
    question: "When will my vehicle actually be verified?",
    answer:
      "Vehicle verification takes place during the onboarding review after vehicle details and inspection documents are uploaded. All required documents—including registration, commercial/rideshare insurance, and safety inspection certificate—must be reviewed and approved prior to your account taking trips.",
  },
];

export function VehicleExploreFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-white py-20 lg:py-24 border-b border-neutral-100">
      <div className="mx-auto max-w-[1040px] px-6 sm:px-12 lg:px-16 flex flex-col items-center gap-12">
        <ScrollReveal className="text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold font-heading text-[#12131C] leading-tight">
            Frequently asked questions
          </h2>
        </ScrollReveal>

        <div className="w-full flex flex-col gap-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <ScrollReveal
                key={faq.question}
                delay={0.05 * (index + 1)}
                className="w-full"
              >
                <div className="w-full rounded-2xl border border-neutral-200/90 bg-white overflow-hidden transition-all duration-200 shadow-sm hover:border-neutral-300">
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base sm:text-lg font-semibold font-heading text-[#12131C] leading-snug">
                      {faq.question}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-full bg-neutral-50 flex items-center justify-center shrink-0 text-neutral-600 transition-transform duration-200 ${
                        isOpen ? "rotate-180 bg-blue-50 text-[#2457FF]" : ""
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-sm sm:text-base font-normal font-sans text-neutral-600 leading-relaxed border-t border-neutral-100">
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
