"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Plus, Minus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

export default function HelpAnswered() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FaqItem[] = [
    {
      question: "How do I search for help on a specific topic?",
      answer:
        "Use the search bar at the top of the help center to type keywords related to your issue (e.g., fare, lost item, or account settings). Relevant articles and direct topics will appear instantly.",
    },
    {
      question: "Do I need an account to use Help?",
      answer:
        "You can browse general help topics, articles, and FAQs without an account. However, trip-specific assistance requires signing in to securely access your authorized data.",
    },
    {
      question: "How do I get help with a specific ride?",
      answer:
        "Sign in to your account, navigate to your recent trips or trip history, select the specific ride you need assistance with, and choose the appropriate support option.",
    },
    {
      question: "What if search doesn't find my issue?",
      answer:
        "If search doesn't cover your exact scenario, you can browse through our core topic categories or reach out directly via non-emergency support channels.",
    },
    {
      question: "How do I contact support directly?",
      answer:
        "Select the relevant topic category (such as Fare, Lost Item, or Service) to initiate an authorized support request tailored directly to your situation.",
    },
    {
      question: "What happens after I report an issue?",
      answer:
        "Your request enters a starting phase and is submitted to the support system. Once accepted by the backend, you will receive clear status updates and tracking details.",
    },
    {
      question: "What if this is a safety emergency?",
      answer:
        "If you are facing an immediate safety emergency or threat, please contact local emergency services (like 911 or local authorities) immediately. Support center tickets are not a replacement for urgent emergency assistance.",
    },
  ];

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full bg-white py-16 px-4 md:px-8 flex flex-col items-center font-sans">
      <div className="w-full max-w-5xl space-y-12">
        {/* Header Section */}
        <div className="text-center space-y-2">
          <span className="text-xs font-['Space_Grotesk'] font-semibold tracking-widest text-neutral-400 uppercase">
            QUESTIONS
          </span>
          <h1 className="text-3xl md:text-4xl font-['Space_Grotesk'] font-extrabold text-neutral-900 tracking-tight">
            Help, answered
          </h1>
        </div>

        {/* FAQ Accordion List */}
        <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className="py-5 transition-colors">
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between text-left group focus:outline-none"
                >
                  <span className="text-base md:text-lg font-semibold text-neutral-900 group-hover:text-blue-600 transition-colors">
                    {faq.question}
                  </span>
                  <div className="w-6 h-6 flex items-center justify-center text-blue-600 flex-shrink-0 ml-4">
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </div>
                </button>
                {isOpen && (
                  <div className="mt-3 pr-8">
                    <p className="text-sm md:text-base text-neutral-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Banner Card with Background Image */}
        <div className="relative rounded-3xl bg-gradient-to-r from-[#0C1323E8] to-[#0C1323E5] overflow-hidden shadow-xl p-8 md:p-12 text-center text-white flex flex-col items-center justify-center min-h-[320px]">
          {/* Background Image & Overlay */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/help-centre/bg.png"
              alt="Support Team Background"
              fill
              className="object-cover opacity-20"
            />
          </div>

          {/* Banner Content */}
          <div className="relative z-10 space-y-6 max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
              Still need a hand?
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="/contact"
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-8 py-3 rounded-full transition-colors shadow-sm"
              >
                Support
              </a>
              <a
                href="#_"
                className="bg-transparent hover:bg-white/10 text-white font-medium text-sm px-8 py-3 rounded-full border border-neutral-600 transition-colors"
              >
                Business sign in
              </a>
            </div>
            <p className="text-xs text-neutral-400">
              New to Zoiko for Business?{" "}
              <a
                href="business-talk-to-sales"
                className="underline hover:text-white transition-colors"
              >
                Create Business Account
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
