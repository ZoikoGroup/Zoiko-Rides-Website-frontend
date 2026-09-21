"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Why don't I see a licence number for my city?",
    answer:
      "We only publish a licence fact once it's approved for public display — see Licences & authorizations above for the current state.",
  },
  {
    question: "Who is legally responsible for my ride?",
    answer:
      "The Merchant of Record and Operator entities identified for your market context bear legal responsibility, as detailed under Commercial & Legal Roles.",
  },
  {
    question: "Is my driver an employee?",
    answer:
      "Worker classification is subject to applicable local labor frameworks and contractual arrangements, and is not predetermined by this general disclosure index.",
  },
  {
    question: "How do I find my applicable disclosures?",
    answer:
      "Use the context filters at the top of this page to select your market, product, and audience to view specific regulatory disclosures.",
  },
];

export function RegulatoryFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="w-full py-16 bg-white border-b border-stone-200">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col items-center gap-6">
        <div className="max-w-[760px] flex flex-col items-center gap-2.5 text-center">
          <span className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
            FAQ
          </span>
          <h2 className="text-zinc-900 text-3xl sm:text-4xl font-bold font-['Space_Grotesk'] leading-tight sm:leading-10">
            Common questions
          </h2>
        </div>

        <div className="w-full max-w-[780px] flex flex-col divide-y divide-stone-200 pt-2">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question} className="py-4 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between text-left group cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-zinc-900 text-base font-bold font-['Inter'] leading-6 group-hover:text-blue-600 transition-colors">
                    {item.question}
                  </span>
                  <span className="p-1 text-gray-500 group-hover:text-blue-600 transition-colors shrink-0 ml-4">
                    {isOpen ? (
                      <Minus className="size-4" />
                    ) : (
                      <Plus className="size-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="pt-1 pr-8">
                    <p className="text-gray-600 text-sm font-normal font-['Inter'] leading-6">
                      {item.answer}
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
