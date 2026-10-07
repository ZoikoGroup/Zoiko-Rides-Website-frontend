"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: "What can a Zoiko Rides business travel policy control?",
    answer:
      "Zoiko Rides business travel policies give organizations granular governance over who can book (designated employees, delegates, or team roles), which vehicle types are authorized (Standard, Comfort, Executive), allowed time and schedule parameters (such as business hours or weekdays only), geographic zones and markets, and automated billing allocation to verified cost centers.",
  },
  {
    question: "How do approval steps work for business rides?",
    answer:
      "When a ride request falls outside standard automatic parameters (e.g. evening rides, higher-tier vehicles, or trips exceeding standard spend ceilings), the system triggers an approval step. Authorized approvers receive immediate notifications in the dashboard to review the trip route, rationale, and estimate before approving or declining.",
  },
  {
    question: "Why does a ride need approval or appear blocked?",
    answer:
      "A ride indicates 'Needs approval' when it triggers a rule that requires management sign-off before confirmation. A ride is 'Blocked' when it conflicts with a hard policy restriction that cannot be requested under standard rules (such as unapproved cities, restricted vehicle categories, or inactive accounts). The exact reason code is always shown clearly during booking.",
  },
  {
    question: "Can an administrator create exceptions?",
    answer:
      "Yes. Organization administrators with authorized credentials can define custom exception rules, assign one-time allowances, or grant delegated overrides. Every exception is permanently logged with the reviewer's identity, timestamp, and justification for audit and compliance purposes.",
  },
  {
    question: "When does a new or changed policy take effect?",
    answer:
      "Draft policies do not affect live travel. Once approved and scheduled, policies take effect immediately or on their configured future-effective date. Crucially, bookings are always governed by the policy version in effect at the exact moment of request confirmation; later changes do not alter already booked rides.",
  },
];

export default function PoliciesFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="w-full bg-white py-16 lg:py-24 border-b border-slate-200/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Got questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1528] font-heading mt-2">
            Frequently asked questions
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Answers to common questions about configuring travel policies and approval workflows.
          </p>
        </div>

        <div className="space-y-3.5">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden transition-all shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors cursor-pointer"
                >
                  <span className="text-base sm:text-lg font-bold font-heading text-[#0B1528]">
                    {faq.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 bg-blue-50 text-[#2563EB]" : "text-slate-400"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-slate-100">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
