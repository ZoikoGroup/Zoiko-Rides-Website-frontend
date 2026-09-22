"use client";

import { useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "Is Zoiko Rides currently hiring?",
    answer:
      "Yes. Open roles are published here as they become available from approved recruiting sources. Check back regularly, as availability changes over time.",
  },
  {
    question: "Where are Zoiko Rides jobs located?",
    answer:
      "Roles are based out of our approved office locations, with hybrid and on-site options depending on the team. Specific location details are listed on each role.",
  },
  {
    question: "What is the hiring process timeline?",
    answer:
      "Timelines vary by role and team availability. After you apply, our recruiting team will reach out with next steps and an estimated timeline for your specific process.",
  },
  {
    question: "Do you offer internships or entry-level roles?",
    answer:
      "Internship and entry-level availability depends on current hiring needs. When these roles are open, they'll be listed alongside our other published positions.",
  },
  {
    question: "Can I apply for a role that's not listed?",
    answer:
      "We only accept applications for roles that are currently published. If a role isn't listed, it isn't open for applications at this time.",
  },
  {
    question: "Can I work as a driver with Zoiko Rides?",
    answer:
      "Driver and fleet partner opportunities are handled separately from these corporate roles. Visit our driving pages to learn more about becoming a driver.",
  },
  {
    question: "What benefits and compensation are offered?",
    answer:
      "Benefits and compensation details are shared during the recruiting process and vary by role, level, and location. Our recruiting team will walk you through specifics if you move forward.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-[#fbfcff] px-6 py-16 lg:px-[140px] lg:py-[70px]">
      <div className="mx-auto flex w-full max-w-[900px] flex-col items-start gap-8">
        <h2 className="text-left font-['Space_Grotesk'] text-[32px] leading-[51.2px] font-bold text-[#1f2937] lg:w-full lg:text-center lg:text-[40px] lg:leading-[48px] lg:text-[#111827]">
          Frequently asked questions
        </h2>

        <div className="flex w-full flex-col items-start gap-4 lg:gap-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="w-full overflow-hidden rounded-xl border border-[#e5e7eb] bg-white"
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-6 text-left lg:p-8"
                >
                  <span className="font-['Space_Grotesk'] text-base font-semibold text-[#1f2937]">
                    {faq.question}
                  </span>
                  <span
                    className={`flex size-6 shrink-0 items-center justify-center font-['Space_Grotesk'] text-lg font-bold text-[#2563eb] transition-transform duration-200 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 lg:px-8 lg:pb-8">
                    <p className="text-[15px] leading-relaxed text-[#6b7280]">
                      {faq.answer}
                    </p>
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
