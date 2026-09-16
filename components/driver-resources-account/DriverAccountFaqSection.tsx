"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "What is a driver account?",
    answer:
      "It is the relationship between your authenticated identity and the driver-specific records needed to use Zoiko Rides. It includes your profile, verification status, compliance state, vehicle link, readiness, restrictions, and appeal rights. Financial data (balance, payouts) is separate.",
  },
  {
    question: "Is signing in the same as being verified to drive?",
    answer:
      "No. Signing in (authentication) simply confirms access to your account. Driver verification is a separate, governed process where your identity documents, background check, licence, and market compliance credentials are validated before you are permitted to drive.",
  },
  {
    question: "What can affect whether I am ready to drive?",
    answer:
      "Both driver-side readiness (identity verification, valid driver's licence, background checks, training, and good standing) and vehicle-side readiness (registration, inspection, insurance, and vehicle eligibility) must be fully active. If any required item expires or fails validation, your status will show as not ready.",
  },
  {
    question: "Can I update all my account information myself?",
    answer:
      "You can edit basic contact details, locale, accessibility preferences, and communication preferences directly in your driver app or portal. Critical fields such as your legal name, driver's licence numbers, bank details, or verified identity documents require governed review and re-verification.",
  },
  {
    question: "Why might my account be restricted?",
    answer:
      "Accounts may be restricted due to expired compliance documents, unverified identity changes, safety reports, policy violations, or suspicious authentication signals. Restrictions are placed with documented reasons and evidence-based records rather than arbitrary actions.",
  },
  {
    question: "Can a computer permanently deactivate me?",
    answer:
      "No. Permanent deactivation is never automated. Automated systems flag risk signals or policy violations, but any severe adverse action or permanent deactivation requires human review and documented decision governance.",
  },
  {
    question: "Can I appeal a restriction?",
    answer:
      "Yes. If your account is subject to an eligible restriction, you can submit an appeal through the driver support portal. A dedicated human review team will re-examine the evidence and decision records associated with your case.",
  },
  {
    question: "How do I request my data or ask for deletion?",
    answer:
      "You can submit a Data Subject Access Request (DSAR) or erasure request through your account settings or privacy support. All requests are identity-verified and fulfilled in accordance with applicable data protection laws, subject to mandatory legal and financial retention requirements.",
  },
];

export default function DriverAccountFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="w-full bg-white py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[900px] flex-col items-start gap-8 px-6 sm:px-10">
        <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-[#0A1128] sm:text-4xl md:text-[40px]">
          Frequently asked questions
        </h2>

        <div className="flex w-full flex-col gap-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200"
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="flex w-full items-center justify-between p-6 text-left transition-colors hover:bg-slate-50"
                  aria-expanded={isOpen}
                >
                  <span className="font-sans text-base font-semibold text-[#0A1128] sm:text-lg">
                    {faq.question}
                  </span>
                  <span
                    className={`ml-4 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-slate-500 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-blue-600" : ""
                    }`}
                  >
                    ▼
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-slate-100 px-6 pb-6 pt-4">
                    <p className="font-sans text-base font-normal leading-7 text-slate-600">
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
