"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FAQS = [
  {
    q: "How do I report a lost item?",
    a: "You can select 'Lost item' under the topic selection on this page or visit our dedicated /lost-item page. We'll connect you securely with the driver to coordinate retrieval without exposing private phone numbers.",
  },
  {
    q: "How do fare and receipt disputes work?",
    a: "Support agents review the recorded trip telemetry and upfront quoted price. Any monetary refund, ledger credit, or fee adjustment is routed through governed Finance/Ledger workflows rather than discretionary support agent overrides.",
  },
  {
    q: "How is an accessibility issue handled differently?",
    a: "Accessibility reports are treated as a first-class issue type and routed with priority to specialists trained in disability accommodation and WCAG 2.2 AA standards. No unnecessary medical diagnoses or certificates are required.",
  },
  {
    q: "What if my issue is actually a safety emergency?",
    a: "Urgent safety concerns must never wait in a support queue. If you are in immediate physical danger, call local emergency services immediately or use our dedicated Rider Safety / Driver Safety SOS gateway.",
  },
  {
    q: "How can I check my case status later?",
    a: "Every report generates a durable reference ID (e.g. #SC-40213). You can check your case status at any time via your account portal or reply directly to the confirmation email.",
  },
  {
    q: "Does submitting a report guarantee a refund?",
    a: "Submitting a report triggers an objective investigation. If a route deviation, unexpected toll, or service failure is verified, an authorized refund or credit is issued directly to your original payment method or Zoiko ledger.",
  },
];

export default function ReportIssueFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="w-full bg-white py-20 sm:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1760px] flex-col items-center gap-3 px-6 sm:px-10 lg:px-36">
        {/* Centered Subtitle */}
        <div className="pb-0.5 text-center">
          <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-tight text-zinc-500">
            QUESTIONS
          </span>
        </div>

        {/* Centered Title */}
        <div className="text-center">
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-10 text-zinc-900 sm:text-4xl">
            Reporting an issue, answered
          </h2>
        </div>

        {/* FAQ Accordion List */}
        <div className="flex w-full max-w-[1004px] flex-col pt-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="border-b border-stone-200">
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="flex w-full items-center justify-between py-5 text-left transition hover:opacity-80 cursor-pointer"
                >
                  <span className="font-['Space_Grotesk'] text-base font-semibold leading-6 text-zinc-900">
                    {faq.q}
                  </span>
                  <span className={`ml-4 flex text-xl font-normal font-['Inter'] leading-8 text-blue-600 transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}>
                    +
                  </span>
                </button>

                {isOpen && (
                  <div className="pb-5 pt-1">
                    <p className="font-['Inter'] text-sm font-normal leading-6 text-zinc-600">
                      {faq.a}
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
