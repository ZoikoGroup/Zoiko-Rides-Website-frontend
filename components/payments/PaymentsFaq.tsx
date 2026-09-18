"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const faqs: { question: string; answer: string }[] = [
  {
    question: "What payment methods does Zoiko accept?",
    answer:
      "Zoiko accepts major debit and credit cards, plus Apple Pay and Google Pay where supported by your device.",
  },
  {
    question: "How do I add or change my payment method?",
    answer:
      "Open the app, go to Payment, tap Add payment method and follow the steps. You can set a new default method at any time.",
  },
  {
    question: "Why did my payment fail?",
    answer:
      "Payments usually fail because of a card issue — an expired card, insufficient funds, or a block from your bank. Try another method or contact your bank.",
  },
  {
    question: "Why is my payment showing as pending?",
    answer:
      "A pending amount is often a temporary authorization used to verify your payment method. It may not be a completed charge and is normally released shortly after your ride.",
  },
  {
    question: "Why was I charged more than expected?",
    answer:
      "Final charges can differ from the initial estimate if your route or ride time changed. Check your receipt for the full breakdown of the fare, fees and adjustments.",
  },
  {
    question: "Why was I charged twice?",
    answer:
      "What looks like a duplicate charge is often one authorization and one final charge. If both amounts completed, contact support and we'll review the duplicate.",
  },
  {
    question: "I don't recognize a charge. What should I do?",
    answer:
      "Start with your ride history and receipts — most charges are explained there. Family or business profiles can also add charges. If it still looks wrong, contact support.",
  },
  {
    question: "How do I get a refund?",
    answer:
      "If a charge is wrong, request a review from the ride's receipt or contact support. Once initiated, refunds return to your original payment method.",
  },
  {
    question: "Where can I find my receipt?",
    answer:
      "Every completed ride has a receipt in your ride history. You can also request records for any completed ride from the receipts section of this page.",
  },
  {
    question: "How do I get an invoice?",
    answer:
      "Business riders can view and manage invoices from the Zoiko for Business dashboard. Personal invoices can be requested from any ride receipt.",
  },
  {
    question: "Can I use a business payment method?",
    answer:
      "Yes. If your company uses Zoiko for Business, you can connect company payment options and manage who can use them from the business dashboard.",
  },
  {
    question: "What happens if my payment method is declined?",
    answer:
      "If a payment method is declined, add another method and settle any outstanding amount. Outstanding balances may limit your ability to request rides.",
  },
];

export function PaymentsFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="w-full bg-[#F8F9FA] py-20 inline-flex flex-col justify-start items-center"
    >
      <div className="w-full max-w-[1440px] px-6 sm:px-12 lg:px-36 flex flex-col justify-start items-center gap-11">
        <ScrollReveal className="w-full max-w-[680px] pt-[2.5px] pb-[0.01px] flex flex-col justify-start items-center gap-5 text-center">
          <p className="text-xs font-bold uppercase leading-5 tracking-wide text-blue-600 font-['Inter']">
            FAQ
          </p>
          <div className="w-full flex flex-col justify-start items-center">
            <h2 className="text-3xl font-bold leading-10 text-zinc-900 font-['Space_Grotesk'] sm:text-4xl">
              Common payment questions
            </h2>
          </div>
        </ScrollReveal>

        <ScrollReveal
          delay={0.1}
          className="w-full max-w-[820px] mx-auto flex flex-col"
        >
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className="w-full border-b border-stone-200"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 pl-1 pr-1 text-left cursor-pointer"
                >
                  <span className="text-base font-semibold leading-7 text-zinc-900 font-['Space_Grotesk']">
                    {faq.question}
                  </span>
                  <span className="flex size-7 shrink-0 items-center justify-center text-gray-600">
                    {isOpen ? (
                      <Minus className="size-4" />
                    ) : (
                      <Plus className="size-4" />
                    )}
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] pb-5 opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden px-1">
                    <p className="max-w-[680px] text-sm font-normal leading-6 text-gray-600 font-['Inter']">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}