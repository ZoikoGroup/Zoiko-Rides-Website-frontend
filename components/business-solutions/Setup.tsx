"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const questions = [
  {
    question: "Who are you arranging travel for?",
    options: ["Employees / team", "Guests / visitors", "Both", "Not sure"],
    selected: "Employees / team",
  },
  {
    question: "Who usually arranges the ride?",
    options: ["Traveler", "Administrator / delegate", "Both", "Not sure"],
    selected: "Administrator / delegate",
  },
  {
    question: "When is travel usually needed?",
    options: ["On demand", "Scheduled / recurring", "Mixed", "Not sure"],
    selected: "Scheduled / recurring",
  },
  {
    question: "What do you most need to manage?",
    options: [
      "Travel rules",
      "Costs / billing",
      "Journey visibility / support",
      "Not sure",
    ],
    selected: "Journey visibility / support",
  },
];

export default function Setup() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  const [answers, setAnswers] = useState(
    questions.map((question) => question.selected)
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleAnswer = (questionIndex: number, answer: string) => {
    setAnswers((current) => {
      const updated = [...current];
      updated[questionIndex] = answer;
      return updated;
    });
  };

  const resetAnswers = () => {
    setAnswers(questions.map((question) => question.selected));
  };

  return (
    <section
      ref={sectionRef}
      id="setup"
      className="w-full bg-stone-100 py-14 font-['Space_Grotesk'] sm:py-16 lg:py-20"
    >
      <div className="mx-auto flex w-full max-w-[1760px] flex-col gap-9 px-5 sm:px-8 lg:px-12 xl:px-20 2xl:px-36">

        {/* Header */}
        <div
          className={`flex flex-col items-start gap-3.5 transition-all duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold leading-5 tracking-tight text-gray-600">
            FOUR QUICK QUESTIONS
          </p>

          <h2 className="text-3xl font-bold leading-10 text-black sm:text-4xl">
            Find your setup
          </h2>

          <p className="max-w-[620px] text-sm leading-5 text-gray-600 sm:text-base">
            Answer a few non-sensitive questions to see 1–3 relevant starting
            points — this doesn&apos;t check eligibility, pricing or account
            status.
          </p>
        </div>

        {/* Main Card */}
        <div
          className={`w-full rounded-[20px] border border-yellow-200 bg-white p-5 transition-all delay-100 duration-700 ease-out sm:p-7 lg:p-9 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          {/* Questions + Image */}
          <div className="grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,1fr)_424px]">

            {/* Questions */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {questions.map((item, questionIndex) => (
                <div
                  key={item.question}
                  className="flex flex-col gap-2.5"
                  style={{
                    transitionDelay: `${150 + questionIndex * 100}ms`,
                  }}
                >
                  <p className="text-xs font-bold leading-4 tracking-tight text-gray-600">
                    QUESTION {questionIndex + 1} OF 4
                  </p>

                  <h3 className="text-base font-bold leading-6 text-blue-900">
                    {item.question}
                  </h3>

                  <div className="flex flex-wrap gap-2.5 pt-0.5">
                    {item.options.map((option) => {
                      const isSelected =
                        answers[questionIndex] === option;

                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() =>
                            handleAnswer(questionIndex, option)
                          }
                          className={`rounded-full border px-4 py-2 text-sm font-semibold leading-5 transition-all duration-200 ${
                            isSelected
                              ? "border-blue-600 bg-gray-100 text-blue-600 shadow-sm"
                              : "border-yellow-200 bg-white text-blue-900 hover:-translate-y-0.5 hover:border-blue-400 hover:text-blue-600"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Image */}
            <div className="order-first h-[320px] overflow-hidden rounded-[20px] lg:h-[420px] xl:order-last xl:h-[513px]">
              <img
                src="/images/business-solutions/setup.png"
                alt="Business travel setup"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>

          {/* Results */}
          <div className="mt-8 border-t border-yellow-200 pt-8">

            <p className="text-xs font-bold leading-4 tracking-tight text-gray-600">
              EXAMPLE RESULT FOR THESE ANSWERS
            </p>

            <div className="mt-5 space-y-3">
              {/* Result 1 */}
              <div className="flex flex-col gap-3 rounded-2xl bg-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-bold leading-5 text-blue-900">
                    Start with: Scheduled and recurring transport
                  </p>

                  <p className="mt-1 text-xs leading-4 text-gray-600">
                    Maps to your admin-arranged, planned-travel answers.
                  </p>
                </div>

                <Link
                  href="/schedule-ride"
                  className="self-start text-xs font-bold leading-5 text-blue-600 transition-transform duration-200 hover:translate-x-1 sm:self-auto"
                >
                  Explore →
                </Link>
              </div>

              {/* Result 2 */}
              <div className="flex flex-col gap-3 rounded-2xl bg-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-bold leading-5 text-blue-900">
                    Then consider: Journey visibility &amp; support
                  </p>

                  <p className="mt-1 text-xs leading-4 text-gray-600">
                    Matches your admin-oversight priority.
                  </p>
                </div>

                <Link
                  href="/business-support"
                  className="self-start text-xs font-bold leading-5 text-blue-600 transition-transform duration-200 hover:translate-x-1 sm:self-auto"
                >
                  Explore →
                </Link>
              </div>
            </div>

            {/* Reset */}
            <button
              type="button"
              onClick={resetAnswers}
              className="mt-5 text-xs font-normal leading-5 text-gray-600 transition-colors duration-200 hover:text-blue-600"
            >
              Reset answers
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}