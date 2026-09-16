"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface PromiseCard {
  title: string;
  description: string;
}

const promiseCards: PromiseCard[] = [
  {
    title: "Policy-compliant request",
    description:
      "The request is checked against your organization's configured policy before anything is accepted.",
  },
  {
    title: "Accepted commercial basis",
    description:
      "The current quote becomes the accepted basis only once confirmed — never assumed in advance.",
  },
  {
    title: "Governed cancellation / adjustment",
    description:
      "Changes follow a governed state — original booking evidence is always preserved.",
  },
];

export default function WhatOwnsTransportationPromiseSection() {
  return (
    <section className="w-full bg-white py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-start gap-8 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col items-start gap-3">
          <span className="font-['Space_Grotesk'] text-xs font-semibold tracking-wider text-zinc-500 uppercase">
            COMMERCIAL TRUTH, NOT A PRICING CARD
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl md:text-[40px]">
            What owns the transportation promise
          </h2>
          <p className="max-w-[800px] font-sans text-base font-normal leading-7 text-zinc-600">
            Pricing + Booking is the canonical authority — this page never states a discount, savings percentage or plan price.
          </p>
        </div>

        {/* Dark Container with 3 Cards */}
        <div className="flex w-full flex-col gap-6 rounded-[20px] bg-gray-900 p-6 sm:p-8 shadow-xl">
          <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-3">
            {promiseCards.map((card, idx) => (
              <div
                key={idx}
                className="flex flex-col rounded-2xl border border-gray-800 bg-gray-900 p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-gray-700"
              >
                <h3 className="font-sans text-sm font-bold text-white sm:text-base">
                  {card.title}
                </h3>
                <p className="mt-2 font-sans text-xs text-gray-400 leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom Commercial Roles Note */}
          <div className="flex items-start gap-3 border-t border-gray-800 pt-5">
            <div className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-blue-300 text-[10px] text-blue-300">
              i
            </div>
            <p className="font-sans text-xs text-slate-300 leading-relaxed">
              Commercial roles — operator, contracting party, merchant of record, invoice issuer, insurer and data roles — are distinct and never collapsed into one blanket statement.
            </p>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
