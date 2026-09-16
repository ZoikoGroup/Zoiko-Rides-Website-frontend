"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FAQS = [
  {
    q: "What does joining the waitlist mean?",
    a: "Joining the waitlist records your interest in Zoiko Rides in your area. It is not a queue position and does not guarantee access when we launch.",
  },
  {
    q: "When will Zoiko Rides launch in my area?",
    a: "We announce availability by area as requirements are confirmed. When we have relevant news for the area you listed, we'll reach out using the contact details you provided.",
  },
  {
    q: "Can I ride now?",
    a: "Zoiko Rides is only available in supported launch markets. Check current coverage to see whether your area is already served.",
  },
  {
    q: "Do I get priority if I join early?",
    a: "No. Joining the waitlist does not provide priority access, early access, or any guaranteed spot.",
  },
  {
    q: "Will this create a Zoiko Rides account for me?",
    a: "No. We won't create a rider account. When availability opens in your area, you can sign up normally.",
  },
  {
    q: "What information do you collect?",
    a: "Only what's needed for this interest request: your email address and your area of interest, plus your marketing preference if you choose to opt in.",
  },
  {
    q: "Will I get marketing emails?",
    a: "Only if you opt in. Marketing updates are optional and separate from your interest request, and you can change that preference anytime.",
  },
  {
    q: "Can I change or remove my information?",
    a: "Yes. You can update your contact preferences or remove your interest anytime through our privacy center.",
  },
];

export function WaitlistFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="w-full bg-[#FBFCFF] px-6 py-20 lg:px-36">
      <div className="mx-auto flex w-full max-w-[900px] flex-col items-center gap-8">
        <ScrollReveal className="text-center">
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-[48px] text-gray-800 md:text-4xl">
            Frequently asked questions
          </h2>
        </ScrollReveal>

        <div className="flex w-full flex-col gap-4">
          {FAQS.map((faq, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.05}>
              <div className="overflow-hidden rounded-2xl bg-white outline outline-1 outline-offset-[-1px] outline-gray-200">
                <button
                  type="button"
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                  aria-expanded={openIndex === idx}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 p-6 text-left"
                >
                  <span className="font-['Space_Grotesk'] text-base font-semibold text-gray-800">
                    {faq.q}
                  </span>
                  <span
                    className={`relative flex size-5 shrink-0 items-center justify-center text-blue-600 transition-transform duration-300 ${
                      openIndex === idx ? "rotate-180" : ""
                    }`}
                  >
                    <svg
                      className="size-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </span>
                </button>
                {openIndex === idx && (
                  <div className="px-6 pb-6 pt-0">
                    <p className="font-['Inter'] text-base leading-6 text-gray-500">
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
