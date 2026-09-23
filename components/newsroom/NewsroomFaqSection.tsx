"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ChevronDown } from "lucide-react";

const FAQ_ITEMS = [
  {
    question: "What is the latest news from Zoiko Rides?",
    answer:
      "We publish all official company, product, and architecture updates directly to this Newsroom. Our latest announcement introduces the Zoiko Rides Accessibility Framework.",
  },
  {
    question: "Has Zoiko Rides launched?",
    answer:
      "Zoiko Rides is rolling out in controlled phases across initial launch markets. Live market availability, driver onboarding status, and waitlists are detailed on our Where We Ride and Drive pages.",
  },
  {
    question: "Where does Zoiko Rides operate?",
    answer:
      "Operations and service availability depend on local market licensing and regulatory approvals. Check our Launch Market and Coverage Area pages for current live locations.",
  },
  {
    question: "What is Zoiko Rides' approach to safety and accessibility?",
    answer:
      "We design safety and accessibility into every stage of the ride with rigorous vehicle capability matching, non-emergency routing, separate urgent SOS paths, and transparent conformance reporting.",
  },
  {
    question: "How can I contact Zoiko Rides media relations?",
    answer:
      "For press inquiries, interview requests, and media assets, please reach out through our Contact page or email press@zoikorides.com.",
  },
  {
    question: "Are there corrections or updates to previous announcements?",
    answer:
      "Yes, any material updates, scope clarifications, or corrections to previously published statements are logged transparently with clear revision notes in our updates archive.",
  },
];

export function NewsroomFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="w-full bg-white py-16 sm:py-20 border-b border-stone-200">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col items-center gap-10">
        {/* Section Heading */}
        <ScrollReveal className="text-center">
          <h2 className="text-zinc-900 text-3xl sm:text-4xl font-bold font-['Space_Grotesk'] leading-tight sm:leading-[48px]">
            Frequently asked questions
          </h2>
        </ScrollReveal>

        {/* FAQ Accordion List */}
        <div className="w-full max-w-[900px] flex flex-col gap-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <ScrollReveal
                key={item.question}
                delay={idx * 0.04}
                className="bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-200 overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full p-6 flex justify-between items-center text-left gap-4 cursor-pointer hover:bg-stone-50/50 transition-colors group"
                  aria-expanded={isOpen}
                >
                  <span className="text-zinc-900 text-base font-medium font-['Inter'] group-hover:text-blue-600 transition-colors">
                    {item.question}
                  </span>
                  <div
                    className={`size-6 rounded-full flex items-center justify-center text-zinc-500 group-hover:text-blue-600 transition-transform duration-200 shrink-0 ${
                      isOpen ? "rotate-180 text-blue-600" : "rotate-0"
                    }`}
                  >
                    <ChevronDown className="size-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 border-t border-stone-100">
                    <p className="text-gray-600 text-sm font-normal font-['Inter'] leading-6">
                      {item.answer}
                    </p>
                  </div>
                )}
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
