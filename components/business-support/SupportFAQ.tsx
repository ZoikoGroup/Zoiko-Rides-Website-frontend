"use client";

import { useEffect, useRef, useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "Do I need a Business account to get help?",
    answer:
      "You can get help with many business travel questions without having a Business account. For organization-specific requests, you may need to provide the relevant business or account details.",
  },
  {
    question: "Can a guest get support without installing the app?",
    answer:
      "Yes. Guests can get assistance without installing the app or having an account. Support can route them to the appropriate help path.",
  },
  {
    question: "How long will my request take?",
    answer:
      "Response times depend on the type and urgency of your request. Once submitted, you will receive a case reference that can be used to track your request.",
  },
  {
    question: "Can Support issue a refund or credit?",
    answer:
      "Support can explain the applicable billing or refund process, but cannot promise a refund or credit before it has been reviewed and confirmed.",
  },
  {
    question: "What if I belong to more than one organization?",
    answer:
      "Provide the organization relevant to your request and, when available, your ride or booking reference. This helps Support route your request to the correct organization.",
  },
  {
    question: "What happens to my case reference?",
    answer:
      "Your case reference identifies your support request. Keep it available when following up so Support can quickly locate the request and its associated information.",
  },
  {
    question: "What if this is a safety emergency?",
    answer:
      "For an active-trip safety emergency, use the urgent safety help option or the emergency services available in your location. Support can help route non-emergency safety concerns.",
  },
];

export default function SupportFAQ() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
      }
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
      <div className="mx-auto flex w-full max-w-[1152px] flex-col items-center gap-3.5 px-4 sm:px-6 lg:px-8">
        {/* Label */}
        <div
          className={`w-full transition-all duration-700 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-center text-xs font-semibold leading-5 tracking-tight text-zinc-500 font-['Inter']">
            QUESTIONS
          </p>
        </div>

        {/* Heading */}
        <div
          className={`w-full transition-all duration-700 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
          style={{ transitionDelay: "80ms" }}
        >
          <h2 className="text-center text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl sm:leading-10 font-['Inter']">
            Support, answered
          </h2>
        </div>

        {/* FAQ List */}
        <div
          className={`w-full max-w-[908px] pt-2 pb-6 transition-all duration-700 sm:pt-4 sm:pb-10 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
          style={{ transitionDelay: "150ms" }}
        >
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className="border-b border-stone-200"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors duration-300"
                >
                  <span className="text-sm font-bold leading-6 text-zinc-900 sm:text-base font-['Inter']">
                    {faq.question}
                  </span>

                  <span className="flex h-6 w-6 shrink-0 items-center justify-center text-blue-600">
                    {isOpen ? (
                      <Minus
                        className="h-5 w-5"
                        strokeWidth={1.8}
                      />
                    ) : (
                      <Plus
                        className="h-5 w-5"
                        strokeWidth={1.8}
                      />
                    )}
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
                    <p className="max-w-[820px] pb-5 pr-8 text-sm font-normal leading-6 text-zinc-600 font-['Inter']">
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