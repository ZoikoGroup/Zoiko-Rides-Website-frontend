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
    question: "Can I drive with Zoiko Rides using a leased vehicle?",
    answer:
      "Yes, in markets where leased vehicles are permitted by local regulations. You must provide a valid lease agreement that explicitly lists you as the lessee or authorized driver and allows commercial ride-hailing use, along with meeting all standard vehicle registration, insurance, and inspection requirements.",
  },
  {
    question: "Can I use a vehicle that isn’t registered in my name?",
    answer:
      "Depending on your city’s municipal and regional licensing requirements, you may be permitted to drive an authorized vehicle owned by a family member, employer, or commercial partner. You will need to provide documented proof of permission (such as an authorization letter or commercial agreement) and demonstrate that your name is active on the commercial rideshare insurance policy.",
  },
  {
    question: "What proof of authorization might I need?",
    answer:
      "Common documentation includes a signed and dated authorization agreement from the registered owner, commercial or personal insurance paperwork explicitly naming you as a covered driver for rideshare trips, and current vehicle registration and roadworthiness inspection certificates.",
  },
  {
    question: "Does authorization mean my vehicle is approved?",
    answer:
      "No. Proof of authorization only verifies your right to operate the vehicle. The vehicle itself must still independently meet all Zoiko Rides safety standards, vehicle age limits, cosmetic/mechanical conditions, and passenger seating requirements for your chosen ride type.",
  },
  {
    question: "Why do requirements vary by market?",
    answer:
      "Vehicle ownership rules and permitted leasing arrangements are strictly governed by municipal city codes, provincial or state transportation authorities, and airport authority regulations. Zoiko Rides adheres strictly to the compliance laws of each individual market.",
  },
  {
    question: "What if my vehicle is supplied by a fleet or employer?",
    answer:
      "If your vehicle is provided by an independent commercial fleet operating on the Zoiko platform, you should join via the Fleet pathway. Fleet partners manage vehicle licensing, assignment, and commercial permits directly through their specialized platform tools.",
  },
  {
    question: "Do accessibility or special ride types have extra vehicle requirements?",
    answer:
      "Yes. Specialized ride categories—such as Wheelchair Accessible Vehicles (WAV), airport luggage-ready XL vehicles, or premium tiers—require specific equipment, seating configurations, or certifications that are inspected separately from general authorization.",
  },
  {
    question: "When is my vehicle actually verified?",
    answer:
      "Your vehicle documents are formally reviewed and verified during the onboarding document submission step. Your driver account will only be activated to accept passenger trips after all vehicle papers, insurance certificates, and inspection records have passed compliance review.",
  },
];

export function AuthorizedLeasedFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-[#F8F9FA] py-20 lg:py-24 border-b border-neutral-200">
      <div className="mx-auto max-w-[960px] px-6 sm:px-12 lg:px-16 flex flex-col items-center gap-12">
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
                delay={0.04 * (index + 1)}
                className="w-full"
              >
                <div className="w-full rounded-2xl border border-neutral-200 bg-white overflow-hidden transition-all duration-200 shadow-sm hover:border-neutral-300">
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
