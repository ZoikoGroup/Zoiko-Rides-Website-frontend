"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FAQS = [
  {
    question: "What is Zoiko for Business?",
    answer:
      "Zoiko for Business is an enterprise transportation management platform that enables organizations to manage employee commutes, guest rides, scheduling, cost allocation, and policy controls from a unified dashboard.",
  },
  {
    question: "Can my team book rides for employees or guests?",
    answer:
      "Yes, authorized travel admins and bookers can arrange rides for both team members and external guests without requiring the passenger to install the app or set up an account.",
  },
  {
    question: "Do guests need the app?",
    answer:
      "No, guests do not need to install the Zoiko app. They receive trip details, driver tracking links, and pickup instructions directly via SMS and mobile web.",
  },
  {
    question: "Can we schedule or arrange recurring travel?",
    answer:
      "Yes, you can schedule one-time future pickups or recurring daily and weekly commutes with capacity protection and guaranteed operational reliability.",
  },
  {
    question: "Can we set travel policies?",
    answer:
      "Yes, travel administrators can define granular policies including permissible vehicle classes, daily/monthly budgets, service hours, geographic geofences, and required project cost codes.",
  },
  {
    question: "Does Zoiko for Business support cost centers and reporting?",
    answer:
      "Yes, you can allocate rides to specific cost centers, projects, or departments, and export comprehensive monthly statements and itemized GST-compliant expense reports.",
  },
  {
    question: "Can admins see business trips?",
    answer:
      "Authorized administrators have purpose-scoped operational visibility into active and completed business trips, ensuring passenger safety while maintaining strict privacy boundaries.",
  },
  {
    question: "Where do I sign in?",
    answer:
      "You can sign in using the 'Business sign in' button in the navigation header or on this page to access your organization's business portal.",
  },
  {
    question: "Is Zoiko always the transport operator or invoice issuer?",
    answer:
      "Zoiko operates as a licensed technology and transportation management platform. Specific operational agreements and invoicing entities depend on local market licensing and your contracted terms.",
  },
];

export function BusinessFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Section Header */}
          <div className="text-center mb-12">
            <div className="text-xs font-semibold tracking-tight text-[#64748B] font-heading uppercase mb-2">
              QUESTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1528] font-heading leading-10">
              Zoiko for Business, answered
            </h2>
          </div>

          {/* FAQ Accordion List */}
          <div className="flex flex-col justify-start items-center w-full">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="w-full py-5 border-b border-[#E5E7EB] flex flex-col justify-start items-start"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex justify-between items-center gap-4 text-left cursor-pointer focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base font-semibold text-[#0B1528] font-sans leading-6">
                      {faq.question}
                    </span>
                    <span className="text-xl font-normal text-[#245DFF] select-none shrink-0">
                      {isOpen ? "-" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pt-3 pr-8 text-sm font-normal text-[#64748B] font-sans leading-6">
                      {faq.answer}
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
