"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FAQ_ITEMS = [
  {
    question: "What kinds of transport partners can join?",
    answer:
      "Independent drivers, licensed taxi operators, private hire fleets, and specialized accessible transport providers may participate depending on local market regulations and approved operating models.",
  },
  {
    question: "What's the difference between the integration models?",
    answer:
      "API Federated offers direct system-to-system integration with webhooks; Connector Federated leverages approved platform adapters to normalize your fleet into Zoiko's mobility contract; Zoiko Managed provides complete turnkey operations with our driver app and fleet management console.",
  },
  {
    question: "How are partners qualified?",
    answer:
      "Partners are evaluated based on legal entity verification, operating licences, insurance compliance, vehicle audit standards, and integration readiness in the target operating jurisdiction.",
  },
  {
    question: "What does onboarding take?",
    answer:
      "Onboarding follows a 4-step sequence: Profile definition, legal/evidence submission, commercial agreement review, and integration deployment/certification. Timelines vary by market and operator readiness.",
  },
  {
    question: "How is quality measured?",
    answer:
      "The Partner Quality Firewall monitors reliability (acceptance, punctuality, completion), safety compliance, accessibility fulfillment, vehicle condition audits, API health, and settlement accuracy.",
  },
  {
    question: "How are earnings calculated?",
    answer:
      "Operator earnings are calculated independently from passenger pricing using the verified mobility ledger. Statements reflect completed trips, quality incentives, and agreed commercial terms.",
  },
];

export function TransportFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-16 sm:py-20 overflow-hidden border-t border-[#F1F5F9]">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="mx-auto max-w-[1160px] flex flex-col justify-start items-start gap-10">
          <ScrollReveal>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#0F172A] leading-tight">
              Frequently asked questions
            </h2>
          </ScrollReveal>

          {/* Accordion Container */}
          <div className="w-full flex flex-col gap-4">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <ScrollReveal key={item.question} delay={index * 0.05} className="w-full">
                  <div className="w-full bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#E2E8F0] hover:outline-[#CBD5E1] transition-all duration-200 overflow-hidden shadow-sm">
                    <button
                      type="button"
                      onClick={() => toggleFaq(index)}
                      className="w-full p-6 sm:p-8 flex items-center justify-between gap-4 text-left transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span className="text-base sm:text-lg font-bold font-heading text-[#0F172A]">
                        {item.question}
                      </span>
                      <div
                        className={`h-8 w-8 shrink-0 rounded-full bg-slate-50 flex items-center justify-center text-[#0F172A] transition-transform duration-200 ${
                          isOpen ? "rotate-180 bg-blue-50 text-[#245DFF]" : ""
                        }`}
                      >
                        <ChevronDown className="h-5 w-5" />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-0 text-sm sm:text-base font-normal text-[#64748B] font-sans leading-relaxed border-t border-slate-100/80">
                        <p className="pt-4">{item.answer}</p>
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
