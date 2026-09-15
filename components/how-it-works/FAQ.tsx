"use client";

import { useEffect, useRef, useState } from "react";

const faqs = [
  {
    question: "How do I request a ride?",
    answer:
      "Enter your pickup and destination details, choose your ride options, review the available fare, and submit your request.",
  },
  {
    question: "When is my ride actually confirmed?",
    answer:
      "Your ride is confirmed once a driver has been successfully assigned to your booking.",
  },
  {
    question: "Can I see the price before I confirm?",
    answer:
      "Yes. The available fare is shown before you confirm your ride.",
  },
  {
    question: "How does driver matching work?",
    answer:
      "Zoiko matches your ride with an available driver based on factors such as location, availability, and trip requirements.",
  },
  {
    question: "Can my assignment change after booking?",
    answer:
      "Your driver assignment may change when necessary to maintain reliable service. You will be updated if the assignment changes.",
  },
  {
    question: "How do scheduled rides work?",
    answer:
      "Choose your pickup time in advance and submit your booking. Your scheduled ride is then handled according to the selected time.",
  },
  {
    question: "What happens if no ride is available?",
    answer:
      "If a ride cannot be matched, you will be informed and can try again later or choose another available option.",
  },
  {
    question: "How do I get help after a trip?",
    answer:
      "You can contact Zoiko support through the available support channels for assistance with your completed trip.",
  },
  {
    question: "What if there's an emergency during a ride?",
    answer:
      "Use the emergency assistance options available during your ride and contact local emergency services when immediate help is required.",
  },
  {
    question: "Do I need the app to use Zoiko?",
    answer:
      "Zoiko services may be available through supported web and app experiences. Follow the available booking options to get started.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const toggleFAQ = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white py-16 font-['Space_Grotesk'] sm:py-20 lg:py-24"
    >
      <div className="mx-auto flex w-full max-w-[1760px] flex-col items-center gap-3.5 px-5 sm:px-8 lg:px-16 xl:px-36">
        {/* Label */}
        <div
          className={`w-full text-center transition-all duration-700 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold uppercase leading-5 tracking-tight text-zinc-500">
            QUESTIONS
          </p>
        </div>

        {/* Heading */}
        <div
          className={`w-full text-center transition-all delay-100 duration-700 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          }`}
        >
          <h2 className="text-3xl font-bold leading-[1.08] tracking-tight text-zinc-900 sm:text-4xl lg:text-[46px]">
            How it works, answered
          </h2>
        </div>

        {/* FAQ List */}
        <div className="mt-3 w-full max-w-[912px] pb-4 sm:mt-4 sm:pb-10">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className={`border-b border-stone-200 transition-all duration-500 ${
                  visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-5 opacity-0"
                }`}
                style={{
                  transitionDelay: `${150 + index * 60}ms`,
                }}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                >
                  <span className="text-sm font-semibold leading-6 tracking-tight text-zinc-900 sm:text-base">
                    {faq.question}
                  </span>

                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center text-2xl font-normal leading-none text-blue-600 transition-transform duration-300 ${
                      isOpen ? "rotate-45" : "rotate-0"
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>

                {/* Answer */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[800px] pb-5 pr-8 text-sm font-normal leading-6 text-zinc-500 sm:text-base">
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