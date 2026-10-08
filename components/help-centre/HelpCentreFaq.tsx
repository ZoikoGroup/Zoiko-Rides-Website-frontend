"use client";

import { useState } from "react";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const faqs: {
  question: string;
  answer: React.ReactNode;
  linkLabel?: string;
  linkHref?: string;
  danger?: boolean;
}[] = [
  {
    question: "How do I get help with a specific ride?",
    answer: (
      <>
        Use the approved trip-specific support flow. Sign in when ride or account context
        {" "}<br className="hidden xl:inline" />
        is required.
      </>
    ),
    linkLabel: "Get help with a ride →",
    linkHref: "#trip-help",
  },
  {
    question: "How do I get a receipt for my ride?",
    answer:
      "Open your ride history, select the trip, and download or email the receipt.",
    linkLabel: "Go to Payments & Pricing →",
    linkHref: "/payments",
  },
  {
    question: "How do I schedule a ride?",
    answer:
      "Choose Schedule instead of Ride now, and set your pickup time in advance.",
    linkLabel: "Learn about scheduling →",
    linkHref: "/schedule-ride",
  },
  {
    question: "Why was my fare different than expected?",
    answer:
      "Traffic, route changes and demand can affect the final fare shown at drop-off.",
    linkLabel: "Understand your charge →",
    linkHref: "/payments",
  },
  {
    question: "How do I change my payment method?",
    answer:
      "Go to Payment methods in your account to add, remove, or set a default option.",
    linkLabel: "Manage payment methods →",
    linkHref: "/payments",
  },
  {
    question: "I lost an item in the car — what should I do?",
    answer:
      "Start from your recent ride and follow the lost-item recovery flow.",
    linkLabel: "Find a lost item →",
    linkHref: "/lost-item",
  },
  {
    question: "I'm having trouble with my account or app — what can I do?",
    answer:
      "Use Account & App help for sign-in, account settings and app troubleshooting.",
    linkLabel: "Go to Account & App help →",
    linkHref: "#account-help",
  },
  {
    question: "How do I contact support directly?",
    answer:
      "Continue to the approved Contact support route from the Help Centre.",
    linkLabel: "Contact support →",
    linkHref: "/contact",
  },
  {
    question: "This is a safety emergency — what do I do?",
    answer:
      "Use the approved safety flow for urgent safety situations — not general Help.",
    linkLabel: "Get safety help →",
    linkHref: "/report-an-issue",
    danger: true,
  },
];

export function HelpCentreFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="w-full bg-white py-28 px-6 sm:px-12 lg:px-16 xl:px-36 scroll-mt-20">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-16">
        <ScrollReveal className="flex max-w-[600px] flex-col items-center gap-3 pt-[3px] text-center">
          <p className="text-xs font-bold uppercase leading-5 tracking-wide text-blue-600 font-['Inter']">
            FAQ
          </p>
          <h2 className="text-3xl font-bold leading-10 text-zinc-900 font-['Space_Grotesk'] sm:text-4xl">
            Common questions
          </h2>
        </ScrollReveal>

        <ScrollReveal
          delay={0.1}
          className="flex w-full max-w-[800px] flex-col border-t border-stone-200"
        >
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className="border-b-[0.8px] border-stone-200"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  suppressHydrationWarning
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-1 py-7 text-left"
                >
                  <span className="text-lg font-semibold text-zinc-900 font-['Space_Grotesk']">
                    {faq.question}
                  </span>
                  <span
                    className={`flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white font-['Inter'] transition-colors ${
                      isOpen ? "bg-blue-600" : "border border-stone-300 text-zinc-900"
                    }`}
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] pb-8 pl-10 pr-1 opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="max-w-[600px] text-base leading-6 text-gray-600 font-['Inter']">
                      {faq.answer}
                    </p>
                    {faq.linkLabel && (
                      <Link
                        href={faq.linkHref ?? "#"}
                        className={`mt-3 inline-flex text-sm font-semibold leading-6 font-['Inter'] ${
                          faq.danger ? "text-amber-700" : "text-blue-800"
                        }`}
                      >
                        {faq.linkLabel}
                      </Link>
                    )}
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

export default HelpCentreFaq;