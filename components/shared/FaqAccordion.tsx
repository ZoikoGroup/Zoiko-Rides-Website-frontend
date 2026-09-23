"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Eyebrow, SectionTitle } from "@/components/shared/SectionUI";

export type FaqItem = { question: string; answer: string };

export function FaqAccordion({ title, items }: { title: string; items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="w-full bg-white py-16 sm:py-20">
      <div className="mx-auto flex w-full max-w-[860px] flex-col items-center px-5 sm:px-8">
        <ScrollReveal className="flex flex-col items-center gap-2 text-center">
          <Eyebrow>Questions</Eyebrow>
          <SectionTitle>{title}</SectionTitle>
        </ScrollReveal>

        <div className="mt-8 w-full">
          {items.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={faq.question} className="border-b border-[#e8e4dc]">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span
                    className={`font-['Inter'] text-sm font-semibold leading-6 transition-colors duration-200 sm:text-base ${
                      isOpen ? "text-[#2457ff]" : "text-[#0f1a2e] hover:text-[#2457ff]"
                    }`}
                  >
                    {faq.question}
                  </span>
                  <Plus
                    className={`size-4 shrink-0 text-[#2457ff] transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <p className="overflow-hidden pr-8 font-['Inter'] text-sm leading-6 text-[#4b505a]">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
