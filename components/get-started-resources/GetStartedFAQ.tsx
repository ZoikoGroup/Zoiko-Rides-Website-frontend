"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What should I set up first for Zoiko Rides Business?",
    answer:
      "Start by confirming your organization’s administrator ownership, setting up primary payment and billing methods, and establishing core travel policy rules before inviting employees.",
  },
  {
    question: "How do I invite my first travelers?",
    answer:
      "Once your account is active, go to the Team or Travelers tab in your Business console. You can invite individuals by email or import a roster via CSV, assigning roles such as Admin, Travel Arranger, or Traveler.",
  },
  {
    question: "Where do I configure travel defaults?",
    answer:
      "Travel defaults—including permitted vehicle tiers, geographic boundaries, ride schedules, and approval limits—are configured under Policies in the Business console.",
  },
  {
    question: "Do I need to sign in to complete setup?",
    answer:
      "Yes. While guides and documentation are public, applying changes, configuring policies, and managing payment methods require signing in to your verified Business account.",
  },
  {
    question:
      "Where do I manage policies, delegates and billing after initial setup?",
    answer:
      "All ongoing management takes place in your Business console dashboard. Dedicated sections allow you to add delegates, download monthly billing statements, and update policies at any time.",
  },
];

export default function GetStartedFAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toggleFAQ = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section
      ref={sectionRef}
      className={`w-full bg-[#F8FAFC] px-5 py-16 transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-20 xl:px-0 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[900px] flex-col items-center gap-8">
        {/* Heading */}
        <h2 className="text-center font-['Space_Grotesk'] text-3xl font-bold leading-tight text-[#0B1528] sm:text-4xl">
          Frequently asked questions
        </h2>

        {/* Accordion list */}
        <div className="flex w-full flex-col gap-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(idx)}
                  className="flex w-full items-center justify-between gap-4 p-6 text-left transition-colors hover:bg-gray-50/50"
                  aria-expanded={isOpen}
                >
                  <span className="font-['Space_Grotesk'] text-base font-bold text-[#0B1528] sm:text-lg">
                    {faq.question}
                  </span>

                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#0B1528] transition-transform duration-300 ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                    strokeWidth={2}
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 font-['Inter'] text-sm font-normal leading-6 text-[#475569] sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
