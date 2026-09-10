"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FAQS = [
  {
    question: "How much does Zoiko for Business cost?",
    answer:
      "Zoiko for Business pricing depends on your organization's setup, travel volume, and commercial agreement. There are no surprise platform fees; costs typically comprise trip fares, any applicable administration or account tools, and negotiated service levels.",
  },
  {
    question: "Is there a public price list or plan catalog?",
    answer:
      "No, Zoiko for Business does not publish fixed public tiers because corporate transportation needs vary significantly by geography, fleet requirements, and agreement scope. We provide tailored pricing proposals upon account setup.",
  },
  {
    question: "How are ride charges calculated for business trips?",
    answer:
      "Trip charges are calculated using upfront fare quotes based on distance, duration, vehicle type, and current market conditions. Negotiated enterprise rates and rules are applied automatically when authorized travelers book.",
  },
  {
    question: "Are taxes and fees included?",
    answer:
      "All applicable statutory taxes, local tolls, airport surcharges, and regulatory fees are itemized transparently in trip quotes and consolidated invoices based on local jurisdiction rules.",
  },
  {
    question: "Can we get a fixed monthly rate?",
    answer:
      "Custom billing agreements, contracted recurring routes, and committed capacity structures can be negotiated as part of enterprise agreements where volume and schedule predictability warrant.",
  },
  {
    question: "Is there a minimum commitment or contract length?",
    answer:
      "Standard business accounts require no minimum trip volume or long-term lock-in. Minimum commitments only apply if your organization specifically requests customized fleet reserves or bespoke SLA agreements.",
  },
  {
    question: "Where do I see my organization's actual invoice?",
    answer:
      "Authorized administrators can access monthly statements, trip-level receipts, and itemized billing exports directly in the Zoiko Business Admin Portal under the Billing section.",
  },
  {
    question: "Do you guarantee a service level?",
    answer:
      "Standard corporate bookings follow market availability. Explicit SLAs and guaranteed response or pickup times apply only where agreed upon in an enterprise contractual addendum with dedicated operational remedies.",
  },
];

export function PricingFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Header */}
          <div className="mb-12 text-center">
            <div className="text-xs font-semibold tracking-tight text-[#64748B] font-heading uppercase">
              QUESTIONS
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1528] font-heading leading-tight">
              Pricing, answered
            </h2>
          </div>

          {/* Accordion List */}
          <div className="divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB]">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    className="flex w-full items-center justify-between text-left text-base font-semibold text-[#0B1528] font-sans hover:text-[#245DFF] transition-colors"
                  >
                    <span>{faq.question}</span>
                    <span className="ml-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xl font-normal text-[#245DFF]">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="mt-3 pr-12">
                      <p className="text-sm font-normal text-[#64748B] font-sans leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
