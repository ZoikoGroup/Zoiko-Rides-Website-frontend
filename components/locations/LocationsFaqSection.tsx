"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FAQS = [
  {
    question: "Is Zoiko available in my city?",
    answer:
      "Check our Locations page or use the city search at the top to see if Zoiko Rides is available in your city. You can also view all our current service areas and cities coming soon.",
  },
  {
    question: "How do I check ride availability?",
    answer:
      "Use our interactive search bar at the top of the Locations page or download the Zoiko mobile app, which automatically detects your current location and displays available ride tiers.",
  },
  {
    question: "Which ride types are available in each city?",
    answer:
      "Depending on your city, we offer Standard Rides, Comfort Sedans, Zoiko XL for groups, and Zoiko Executive Chauffeur services.",
  },
  {
    question: "Can I schedule airport rides?",
    answer:
      "Yes, you can schedule airport pickups and drop-offs up to 30 days in advance with real-time flight tracking and designated pickup zones in all supported cities.",
  },
  {
    question: "Can I drive in any Zoiko city?",
    answer:
      "Driver-partners can drive within their registered state and approved operating zones. If you wish to operate in a different city, you can request a zone transfer in the DriverX app.",
  },
  {
    question: "Is Zoiko Business available everywhere?",
    answer:
      "Zoiko Business is available in all primary metropolitan areas and select expanding cities, providing unified corporate invoicing and travel management.",
  },
  {
    question: "How do I request accessibility rides?",
    answer:
      "Accessibility vehicles with trained drivers are available in select cities. You can toggle the accessibility preference when selecting your ride in the app.",
  },
  {
    question: "How do I know when Zoiko launches in my city?",
    answer:
      "Click 'Notify Me' under your city in the Expanding Cities section, and we will email you the moment our services go live with exclusive launch ride discounts.",
  },
];

export function LocationsFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="py-20 bg-[#F7F8F9]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Section Heading - Centered */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold tracking-tight text-[#0B1528] font-heading leading-10">
              Frequently asked questions
            </h2>
          </div>

          {/* FAQ Accordion List */}
          <div className="flex flex-col justify-start items-start gap-3 w-full">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="w-full bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-[#E5E7EB] flex flex-col justify-start items-start overflow-hidden shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-5 flex justify-between items-center gap-4 text-left cursor-pointer focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base font-semibold text-[#0B1528] font-sans leading-6">
                      {faq.question}
                    </span>
                    <span className="w-5 h-8 text-center text-indigo-600 text-3xl font-medium font-sans leading-8 select-none shrink-0 flex items-center justify-center">
                      {isOpen ? "-" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 text-sm font-normal text-[#64748B] font-sans leading-6">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
