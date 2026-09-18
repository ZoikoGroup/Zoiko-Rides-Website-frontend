"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "What's the fastest way to get help?",
    answer:
      "Start with a specialist path — Help centre, Rider support, Driver support, Lost item, or Payments. They go straight to the right workflow.",
  },
  {
    question: "What should I do in an emergency?",
    answer:
      "If you are in immediate danger or need urgent emergency assistance, please call your local emergency services (e.g. 999 or 911) immediately. For in-ride safety concerns, you can also trigger the in-app Safety SOS toolkit.",
  },
  {
    question: "What should I include in my message?",
    answer:
      "Include a clear summary of what happened, relevant trip or payment references, and any details that can help our specialists resolve your question. Never include passwords, PINs, or full payment card numbers.",
  },
  {
    question: "I have a payment or lost item question — is this the right place?",
    answer:
      "While you can send a general message here, our dedicated Lost Item reporting and Payments Help workflows route directly to specialized resolution teams and will typically get you answered faster.",
  },
  {
    question: "Why does a channel say \"unavailable\"?",
    answer:
      "Channels are only marked active when specialists are online and able to respond within guaranteed times. If a channel is closed or overloaded, we mark it unavailable and route you to asynchronous contact options.",
  },
  {
    question: "Will you ask for my account or payment details?",
    answer:
      "No. Zoiko Rides agents will never ask for your passwords, one-time verification codes (OTPs), or full 16-digit payment card numbers. Any account verification is conducted securely within your account portal.",
  },
];

export default function ContactFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center gap-10 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[700px] flex-col items-center gap-3 text-center">
          <span className="font-['Inter'] text-xs font-semibold uppercase tracking-wide text-blue-600">
            FAQ
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl md:text-[40px]">
            Common contact questions
          </h2>
        </div>

        {/* FAQ Accordion List */}
        <div className="w-full max-w-[760px] divide-y divide-stone-200">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div key={idx} className="py-4 sm:py-5">
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="flex w-full items-center justify-between gap-4 text-left transition-colors cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-['Inter'] text-base font-bold text-zinc-900 sm:text-lg">
                    {faq.question}
                  </span>
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-gray-600 transition-transform duration-200">
                    {isOpen ? (
                      <Minus className="h-4 w-4 stroke-[2.5]" />
                    ) : (
                      <Plus className="h-4 w-4 stroke-[2.5]" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="pt-3 pr-8">
                    <p className="font-['Inter'] text-sm font-normal leading-relaxed text-gray-600 sm:text-base">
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
