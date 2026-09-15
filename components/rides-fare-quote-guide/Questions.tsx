"use client";

import { useEffect, useRef, useState } from "react";

const questions = [
  {
    question: "What is a quote?",
    answer:
      "A quote is a versioned, time-limited proposed price for your specific trip. It isn't a booking until you accept it.",
  },
  {
    question: "What can affect my price?",
    answer:
      "Your price can depend on factors such as the selected product, time and distance, applicable fees, demand conditions, promotions, tax, and any negotiated Business pricing that applies to your trip.",
  },
  {
    question: "Can the final fare change after my trip?",
    answer:
      "In specific governed circumstances, the final fare can differ from the original quote. Any applicable adjustment is recorded on your receipt with the reason it was applied.",
  },
  {
    question: "Why can a quote expire?",
    answer:
      "A quote is time-limited because availability, pricing conditions, and other trip-specific inputs can change. Once expired, the original quote is no longer bookable.",
  },
];

export default function Questions() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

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
      {
        threshold: 0.1,
      }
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
      className={`overflow-hidden bg-white px-5 py-16 font-['Space_Grotesk'] transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-20 xl:px-0 ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center">

        {/* HEADER */}
        <div className="flex w-full flex-col items-center gap-3 pb-8 text-center sm:pb-10">
          <p className="text-xs font-semibold leading-5 tracking-tight text-blue-600">
            QUESTIONS
          </p>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl">
            Fare &amp; quote questions, answered
          </h2>
        </div>

        {/* FAQ */}
        <div className="w-full max-w-[904px]">
          {questions.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.question}
                className="border-b border-gray-200"
              >
                <button
                  type="button"
                  onClick={() => toggleQuestion(index)}
                  className="flex w-full items-center justify-between gap-6 px-1 py-5 text-left transition-all duration-300 hover:text-blue-600"
                  aria-expanded={isOpen}
                >
                  {/* QUESTION */}
                  <span className="text-base font-bold leading-6 text-gray-900 transition-colors duration-300">
                    {item.question}
                  </span>

                  {/* ICON */}
                  <span
                    className={`flex size-7 shrink-0 items-center justify-center text-xl font-normal leading-8 text-slate-600 transition-transform duration-300 ${
                      isOpen ? "rotate-45" : "rotate-0"
                    }`}
                  >
                    +
                  </span>
                </button>

                {/* ANSWER */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[680px] px-1 pb-5 text-sm leading-5 text-slate-600">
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