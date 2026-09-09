"use client";

import { useEffect, useRef, useState } from "react";

type FAQItem = {
  question: string;
  answer: string;
};

const faqs: FAQItem[] = [
  {
    question: "What documents are required to become a driver?",
    answer:
      "The exact documents vary by market, but typically include: a valid driver's license, government-issued ID, proof of vehicle registration, and proof of insurance. Some areas may require additional compliance documents. You'll be notified of all requirements before you apply.",
  },
  {
    question: "Do driver requirements vary by market?",
    answer:
      "Yes. Driver requirements can vary depending on your country, city, and local regulations. Before you apply, we'll show you the requirements that apply to your market.",
  },
  {
    question: "Do I need my own vehicle?",
    answer:
      "Not necessarily. Depending on your market, you may be able to drive through a fleet partner or another approved vehicle arrangement.",
  },
  {
    question: "How does identity verification work?",
    answer:
      "Identity verification uses your submitted information and documents to confirm that you are who you say you are. Additional verification may be required depending on your market.",
  },
  {
    question: "What happens after I submit documents?",
    answer:
      "Your documents are reviewed for completeness and compliance. If additional information is needed, you'll be contacted. Once the review is complete, you'll receive the next steps for your application.",
  },
  {
    question: "Can I drive through a fleet partner?",
    answer:
      "Yes, where fleet partnerships are available. Fleet drivers may have different requirements and onboarding steps depending on the market.",
  },
  {
    question: "How do I know when applications are open in my area?",
    answer:
      "You can check your city and country on the market requirements page to see whether applications are currently open in your area.",
  },
  {
    question: "How do I continue an existing application?",
    answer:
      "If you've already started an application, you can sign in to your driver account and continue from where you left off. Your progress is saved automatically.",
  },
];

export default function FAQ() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("is-visible");
        } else {
          section.classList.remove("is-visible");
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -80px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const toggleFAQ = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      ref={sectionRef}
      className="
        group
        relative
        w-full
        overflow-hidden
        bg-[#F7F7F7]
        px-4
        py-16
        sm:px-6
        sm:py-20
        lg:px-8
      "
    >
      {/* Background glow */}
      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/3
          h-[420px]
          w-[420px]
          -translate-x-1/2
          rounded-full
          bg-[#245DFF]/5
          blur-3xl
          opacity-0
          transition-all
          duration-1000
          group-[.is-visible]:opacity-100
          group-[.is-visible]:scale-110
        "
      />

      <div
        className="
          relative
          mx-auto
          w-full
          max-w-[900px]
        "
      >
        {/* Heading */}
        <div
          className="
            flex
            justify-center
            opacity-0
            translate-y-10
            transition-all
            duration-700
            ease-[cubic-bezier(0.22,1,0.36,1)]
            group-[.is-visible]:translate-y-0
            group-[.is-visible]:opacity-100
          "
        >
          <h2
            className="
              text-center
              text-3xl
              font-bold
              leading-10
              tracking-[-0.02em]
              text-[#102A43]
              sm:text-4xl
            "
          >
            Frequently asked questions
          </h2>
        </div>

        {/* FAQ List */}
        <div
          className="
            mt-10
            flex
            flex-col
            gap-3
          "
        >
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className="
                  translate-y-10
                  overflow-hidden
                  rounded-xl
                  border
                  border-[#E5E7EB]
                  bg-white
                  opacity-0
                  shadow-[0_1px_2px_rgba(16,42,67,0.02)]
                  transition-all
                  duration-700
                  ease-[cubic-bezier(0.22,1,0.36,1)]
                  hover:-translate-y-0.5
                  hover:border-[#D4D9E2]
                  hover:shadow-[0_8px_24px_rgba(16,42,67,0.06)]
                  group-[.is-visible]:translate-y-0
                  group-[.is-visible]:opacity-100
                "
                style={{
                  transitionDelay: `${150 + index * 70}ms`,
                }}
              >
                {/* Question */}
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="
                    flex
                    w-full
                    items-center
                    justify-between
                    gap-5
                    px-5
                    py-5
                    text-left
                    transition-colors
                    duration-200
                    hover:bg-[#FAFBFF]
                    focus:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-inset
                    focus-visible:ring-[#245DFF]
                  "
                >
                  <span
                    className="
                      text-sm
                      font-semibold
                      leading-6
                      text-[#102A43]
                      sm:text-base
                    "
                  >
                    {faq.question}
                  </span>

                  {/* Plus / Minus */}
                  <span
                    className={`
                      flex
                      h-8
                      w-8
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      text-2xl
                      font-medium
                      leading-none
                      text-[#4F46E5]
                      transition-all
                      duration-300
                      ${
                        isOpen
                          ? "rotate-45 bg-[#EEF2FF]"
                          : "rotate-0 bg-transparent"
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
                    transition-[grid-template-rows,opacity]
                    duration-400
                    ease-[cubic-bezier(0.22,1,0.36,1)]
                    ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }
                  `}
                >
                  <div className="overflow-hidden">
                    <div
                      className="
                        px-5
                        pb-5
                        text-sm
                        font-normal
                        leading-6
                        text-[#526477]
                      "
                    >
                      {faq.answer}
                    </div>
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