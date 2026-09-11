"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FAQ_ITEMS = [
  {
    question: 'What does "served" actually mean?',
    answer:
      "It means the airport has an approved public service publication for a stated scope and time period — not a guarantee of live driver availability, every product, or every terminal.",
  },
  {
    question: "Why can't I find my airport?",
    answer:
      'Either it isn\'t currently published in the directory, or your search needs refining — try the airport code or nearest major city. "Can\'t confirm" isn\'t the same as "not served."',
  },
  {
    question: "Does a listed airport guarantee a ride is available right now?",
    answer:
      "No — listing reflects published service scope, not live driver supply. Availability is confirmed when you actually request or schedule a ride.",
  },
  {
    question: "Where do I find exact pickup instructions?",
    answer:
      "In the Pickup Guide, linked from an airport's result when source-backed guidance exists — this directory doesn't duplicate those instructions.",
  },
];

export function FaqSection() {
  const [openIndexes, setOpenIndexes] = useState<number[]>(
    FAQ_ITEMS.map((_, index) => index)
  );

  const toggleFaq = (index: number) => {
    setOpenIndexes((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index]
    );
  };

  return (
    <section className="bg-white px-6 py-16 sm:px-12 sm:py-20 lg:px-20 lg:py-[70px] xl:px-[140px]">
      <div className="mx-auto flex max-w-[1010px] flex-col items-start gap-8 lg:items-center">
        <ScrollReveal className="flex flex-col items-start gap-2 text-left lg:items-center lg:text-center">
          <p className="text-[13px] font-semibold font-heading tracking-[0.26px] text-[#2F5BFF]">
            QUESTIONS
          </p>
          <h2 className="text-2xl font-bold font-heading tracking-[-0.3px] text-[#0E1320] sm:text-3xl lg:text-[30px]">
            Airports served, answered
          </h2>
        </ScrollReveal>

        <div className="flex w-full flex-col">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndexes.includes(index);
            return (
              <ScrollReveal
                key={item.question}
                delay={index * 0.05}
                className="w-full border-b border-[#E4E7EF]"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                >
                  <span className="text-[15px] font-semibold font-heading text-[#0E1320]">
                    {item.question}
                  </span>
                  <span className="shrink-0 font-heading text-xl font-normal text-[#4B5468]">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <p className="max-w-[640px] pb-5 text-sm font-sans leading-[1.6] text-[#4B5468]">
                    {item.answer}
                  </p>
                )}
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
