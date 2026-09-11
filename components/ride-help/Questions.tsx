"use client";

import { useEffect, useRef, useState } from "react";

const questions = [
  {
    question: "How do I search for help on a specific topic?",
    answer:
      "Use the help topics to browse by issue, or search for a specific question. Each topic routes you to the most relevant support information.",
  },
  {
    question: "Do I need an account to use Help?",
    answer:
      "No. You can browse general help topics without an account. Sign in is only required when help needs access to your own authorized trip information.",
  },
  {
    question: "How do I get help with a specific ride?",
    answer:
      "Sign in and select the relevant ride from your trip history. This allows Help to use your authorized trip context when providing support.",
  },
  {
    question: "What if search doesn't find my issue?",
    answer:
      "Browse the available topics or use the relevant support flow. If your issue still isn't covered, continue to the available non-emergency support options.",
  },
  {
    question: "How do I contact support directly?",
    answer:
      "Choose the support option that matches your issue. Some topics have dedicated flows, while others provide additional ways to continue with support.",
  },
  {
    question: "What happens after I report an issue?",
    answer:
      "Your request can be starting, accepted, failed, or degraded. Help shows the actual state rather than claiming that a request was submitted before the support system accepts it.",
  },
  {
    question: "What if this is a safety emergency?",
    answer:
      "For an immediate safety emergency, use the appropriate emergency services in your location. The Help system is not a replacement for emergency response.",
  },
];

export default function Questions() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const toggleQuestion = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto flex w-full max-w-[1760px] flex-col items-center gap-6 px-5 sm:px-8 lg:px-16 xl:px-36">

        {/* Heading */}
        <div
          className={`flex w-full flex-col items-center gap-3 transition-all duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-center text-xs font-semibold leading-5 tracking-tight text-[#707070]">
            QUESTIONS
          </p>

          <h2 className="text-center text-3xl font-bold leading-tight text-[#102A5C] sm:text-4xl">
            Help, answered
          </h2>
        </div>

        {/* Questions */}
        <div
          className={`flex w-full max-w-[1024px] flex-col pt-2 pb-4 transition-all duration-700 ease-out sm:pt-4 sm:pb-10 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
          style={{
            transitionDelay: "150ms",
          }}
        >
          {questions.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.question}
                className="border-b border-[#E8D98A]"
              >
                <button
                  type="button"
                  onClick={() => toggleQuestion(index)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center justify-between gap-5 py-5 text-left transition-all duration-300"
                >
                  <span className="text-sm font-semibold leading-6 text-[#102A5C] transition-colors duration-300 group-hover:text-[#2457FF] sm:text-base">
                    {item.question}
                  </span>

                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xl font-normal leading-7 text-[#2457FF] transition-all duration-300 ${
                      isOpen
                        ? "rotate-45 bg-[#F0F0F0]"
                        : "group-hover:bg-[#F0F0F0]"
                    }`}
                  >
                    +
                  </span>
                </button>

                {/* Answer */}
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] pb-5 opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="max-w-[850px] pr-10 text-sm font-normal leading-6 text-[#525252]">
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