"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Plus, X } from "lucide-react";

const FAQ_ITEMS = [
  {
    question: "What data do you collect about me?",
    answer:
      'See "Data we handle" above for the full set of categories, including which ones get extra care.',
  },
  {
    question: "Do you track my location all the time?",
    answer:
      "No. Location is collected during active trips for pickup accuracy, navigation, safety features, and fare validation. Background location access is subject to your explicit device permissions and can be modified in your operating system settings at any time.",
  },
  {
    question: "How long do you keep my data?",
    answer:
      "We retain personal data only for as long as necessary to fulfill the purposes for which it was collected, comply with legal, tax, or regulatory obligations, and resolve disputes in accordance with our governed retention schedule.",
  },
  {
    question: "Can I delete my data?",
    answer:
      "Yes. You can request erasure of your personal data through our privacy request process, subject to statutory retention requirements such as regulatory records, completed transaction history, and safety incident documentation.",
  },
  {
    question: "Do you use my data to train AI?",
    answer:
      "We disclose automated processing or AI only where an approved feature specifically uses it. We do not broadly repurpose personal data for unsupported AI model training without clear, explicit disclosure.",
  },
  {
    question: "Who can I contact about privacy?",
    answer:
      "You can submit a formal privacy request through our Privacy Rights entry point or reach out to our dedicated Data Protection and Compliance team via our support channels.",
  },
];

export function PrivacyFaqSection() {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  return (
    <section id="faq" className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        {/* Centered Header */}
        <ScrollReveal>
          <div className="text-center max-w-2xl">
            <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
              FAQ
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-zinc-900 font-['Space_Grotesk'] leading-tight">
              Common privacy questions
            </h2>
          </div>
        </ScrollReveal>

        {/* Centered Accordion List */}
        <div className="w-full max-w-3xl flex flex-col divide-y divide-stone-200/80 border-b border-stone-200/80 mt-10">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndices.includes(idx);
            return (
              <ScrollReveal key={item.question} delay={idx * 0.03}>
                <div className="py-4">
                  <button
                    type="button"
                    onClick={() => toggleIndex(idx)}
                    className="w-full flex items-center justify-between text-left gap-4 focus:outline-none group"
                  >
                    <span className="text-sm sm:text-base font-bold text-zinc-900 font-['Space_Grotesk'] group-hover:text-blue-600 transition-colors">
                      {item.question}
                    </span>
                    <span className="shrink-0 text-stone-400 group-hover:text-zinc-700 transition-colors">
                      {isOpen ? (
                        <X className="size-4" />
                      ) : (
                        <Plus className="size-4" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="mt-2.5 text-xs sm:text-sm text-stone-500 font-['Inter'] leading-relaxed pr-6">
                      {item.answer}
                    </div>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
