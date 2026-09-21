"use client";

import { useEffect, useRef, useState } from "react";

const questions = [
  {
    question: "Which airports support scheduling and flight details?",
    answer:
      "Airport availability depends on the route and the airport's current capabilities. When supported, scheduling and flight details are shown during booking.",
  },
  {
    question: "What happens if my flight is delayed or diverted?",
    answer:
      "Your flight status is tracked separately from your booking time. If your flight is delayed or diverted, the latest available status is shown without automatically changing your pickup time.",
  },
  {
    question: "How do I find my pickup point at the terminal?",
    answer:
      "After booking, you'll receive clear pickup guidance for your terminal, including the relevant pickup area and directions. Follow the current terminal signage when you arrive.",
  },
  {
    question: "Are airport fees and tolls included in my quote?",
    answer:
      "Your quote shows airport, toll and local fees only when they actually apply to your current trip. The displayed total is itemized so you can see what is included.",
  },
  {
    question: "Can I request an accessible vehicle for an airport trip?",
    answer:
      "Yes. Accessibility requirements can be included when you book. Eligible accessible vehicles are matched against the requirements for your trip.",
  },
];

export default function Questions() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const toggleQuestion = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-hidden bg-white py-16 font-['Space_Grotesk'] border-t border-stone-200 sm:py-20"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start sm:items-center px-5 sm:px-8 lg:px-10">
        {/* Section Label */}
        <div
          className={`w-full text-left sm:text-center transition-all duration-700 ease-out ${
            visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold leading-5 tracking-tight text-blue-600 sm:text-zinc-500 uppercase">
            QUESTIONS
          </p>
        </div>

        {/* Heading */}
        <div
          className={`mt-1 sm:mt-3 w-full text-left sm:text-center transition-all duration-700 ease-out ${
            visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
          style={{ transitionDelay: "100ms" }}
        >
          <h2 className="text-2xl sm:text-4xl font-bold leading-tight sm:leading-10 tracking-tight text-zinc-900">
            Airport rides, answered
          </h2>
        </div>

        {/* Questions Accordion */}
        <div className="mt-6 sm:mt-8 w-full max-w-4xl">
          {questions.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.question}
                className={`border-b border-stone-200 transition-all duration-700 ease-out ${
                  visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
                style={{
                  transitionDelay: `${180 + index * 70}ms`,
                }}
              >
                <button
                  type="button"
                  onClick={() => toggleQuestion(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-4 sm:py-5 text-left transition-colors duration-200 hover:text-blue-600 group"
                >
                  <span
                    className={`text-sm sm:text-base font-semibold leading-6 transition-colors duration-200 font-['Inter'] ${
                      isOpen ? "text-blue-600" : "text-zinc-900"
                    }`}
                  >
                    {item.question}
                  </span>

                  {/* Plus / Minus Button */}
                  <span className="flex size-5 sm:size-6 shrink-0 items-center justify-center rounded-lg sm:rounded-none border sm:border-0 border-stone-300 text-xs sm:text-xl font-normal text-zinc-600 sm:text-blue-600 transition-transform duration-300">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {/* Answer */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100 pb-4"
                      : "grid-rows-[0fr] opacity-0 pb-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-3xl pr-4 sm:pr-10 text-xs sm:text-sm leading-5 sm:leading-6 text-zinc-600 font-['Inter']">
                      {item.answer}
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