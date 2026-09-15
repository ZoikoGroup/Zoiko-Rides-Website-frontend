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
      {
        threshold: 0.12,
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
      className="w-full overflow-hidden bg-white py-16 font-['Space_Grotesk'] sm:py-20"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center px-5 sm:px-8 lg:px-10">
        {/* Section Label */}
        <div
          className={`
            w-full
            text-center
            transition-all
            duration-700
            ease-out
            ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }
          `}
        >
          <p className="text-xs font-semibold leading-5 tracking-tight text-zinc-500">
            QUESTIONS
          </p>
        </div>

        {/* Heading */}
        <div
          className={`
            mt-3
            w-full
            text-center
            transition-all
            duration-700
            ease-out
            ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }
          `}
          style={{
            transitionDelay: "100ms",
          }}
        >
          <h2 className="text-3xl font-bold leading-10 tracking-tight text-zinc-900 sm:text-4xl">
            Airport rides, answered
          </h2>
        </div>

        {/* Questions */}
        <div className="mt-8 w-full">
          {questions.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.question}
                className={`
                  border-b border-stone-200
                  transition-all
                  duration-700
                  ease-out
                  ${
                    visible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-8 opacity-0"
                  }
                `}
                style={{
                  transitionDelay: `${180 + index * 70}ms`,
                }}
              >
                <button
                  type="button"
                  onClick={() => toggleQuestion(index)}
                  aria-expanded={isOpen}
                  className="
                    flex
                    w-full
                    items-center
                    justify-between
                    gap-6
                    py-5
                    text-left
                    transition-colors
                    duration-200
                    hover:text-blue-600
                  "
                >
                  <span
                    className={`
                      text-sm
                      font-semibold
                      leading-6
                      transition-colors
                      duration-200
                      sm:text-base
                      ${
                        isOpen
                          ? "text-blue-600"
                          : "text-zinc-900"
                      }
                    `}
                  >
                    {item.question}
                  </span>

                  {/* Plus / Minus */}
                  <span
                    className={`
                      flex
                      h-6
                      w-6
                      shrink-0
                      items-center
                      justify-center
                      text-xl
                      font-normal
                      leading-8
                      text-blue-600
                      transition-transform
                      duration-300
                      ${
                        isOpen
                          ? "rotate-45"
                          : "rotate-0"
                      }
                    `}
                  >
                    +
                  </span>
                </button>

                {/* Answer */}
                <div
                  className={`
                    grid
                    transition-all
                    duration-300
                    ease-in-out
                    ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }
                  `}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-3xl pb-5 pr-10 text-sm leading-6 text-zinc-600">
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