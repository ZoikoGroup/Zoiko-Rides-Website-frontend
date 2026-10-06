"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Do I need a Business account to browse resources?",
    answer:
      "No — public Business documentation is browsable without signing in. Account-specific actions require Business sign in.",
  },
  {
    question: "Can I get help with a billing dispute here?",
    answer:
      "No — Resources covers general guidance only. Account-specific billing issues go through Support or your Business console.",
  },
  {
    question: "What does “superseded” mean on a resource?",
    answer:
      "It means the guide has been replaced by a current version. We route you to the replacement rather than leaving the old page live.",
  },
  {
    question: "Where do I report a safety concern?",
    answer:
      "Use the dedicated safety path above, not resource search — it's built to get you help faster.",
  },
];

export default function BusinessFAQ() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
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
      className="w-full bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto flex w-full max-w-[1152px] flex-col items-center gap-12 px-4 sm:px-6 lg:gap-16 lg:px-8">
        {/* FAQ Header + List */}
        <div className="flex w-full flex-col items-center gap-8 lg:gap-10">
          {/* Header */}
          <div
            className={`w-full max-w-[560px] transition-all duration-700 ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <div className="flex flex-col items-center gap-3.5">
              <div className="text-center text-xs font-semibold uppercase leading-5 tracking-tight text-blue-600 font-['Inter']">
                QUESTIONS
              </div>

              <h2 className="text-center text-3xl font-bold leading-tight text-gray-900 sm:text-4xl sm:leading-10 font-['Inter']">
                Business resources, answered
              </h2>
            </div>
          </div>

          {/* FAQ Items */}
          <div className="w-full max-w-[760px]">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={faq.question}
                  className={`border-b border-[#E7E5E4] transition-all duration-500 ${
                    visible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-6 opacity-0"
                  }`}
                  style={{
                    transitionDelay: `${index * 100}ms`,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 px-1 py-5 text-left"
                  >
                    <span className="text-sm font-semibold leading-6 text-gray-900 sm:text-base font-['Inter']">
                      {faq.question}
                    </span>

                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#334155] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : "rotate-0"
                      }`}
                      strokeWidth={1.8}
                    />
                  </button>

                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[640px] px-1 pb-5 text-sm font-normal leading-5 text-[#334155] font-['Inter']">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div
          className={`w-full max-w-[1160px] rounded-3xl bg-[#172554] px-5 py-10 transition-all duration-700 sm:px-10 sm:py-12 lg:px-16 lg:py-16 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <div className="flex flex-col items-center gap-3.5 text-center">
            <h3 className="text-3xl font-bold leading-tight text-white sm:text-4xl sm:leading-10 font-['Inter']">
              Ready to find what your team needs?
            </h3>

            <p className="text-sm font-normal leading-6 text-[#BFDBFE] sm:text-base font-['Inter']">
              Browse by task or search current Business documentation.
            </p>

            {/* Buttons */}
            <div className="flex w-full flex-col items-center justify-center gap-3 pt-4 sm:w-auto sm:flex-row">
              <a
                href="#task-guide"
                className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-blue-600 px-5 py-2.5 text-center text-sm font-semibold leading-5 text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg sm:w-auto font-['Inter']"
              >
                Explore resources
              </a>

              <button
                type="button"
                className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-white/40 px-5 py-2.5 text-center text-sm font-semibold leading-5 text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/70 hover:bg-white/10 sm:w-auto font-['Inter']"
              >
                Business sign in
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}