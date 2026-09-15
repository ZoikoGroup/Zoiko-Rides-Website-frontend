"use client";

import { useEffect, useRef, useState } from "react";

const faqs = [
  {
    question: "Which Zoiko for Business solution is right for my team?",
    answer:
      "It depends on your business needs. You can compare employee travel, guest transportation, scheduled rides, travel policies, cost management, and journey support to find the right solution.",
  },
  {
    question: "Can employees book their own business rides?",
    answer:
      "Yes. Employees can book business rides when your organization gives them the appropriate access and permissions.",
  },
  {
    question: "Can I arrange a ride for a guest?",
    answer:
      "Yes. Business users can arrange rides for guests and visitors without requiring the guest to manage the booking themselves.",
  },
  {
    question: "Can we schedule recurring rides?",
    answer:
      "Yes. Scheduled and recurring transportation can be arranged for regular business travel requirements.",
  },
  {
    question: "Can we set travel policies?",
    answer:
      "Yes. Businesses can establish travel rules and control who can book and how business rides are arranged.",
  },
  {
    question: "Can we use cost centers or business billing?",
    answer:
      "Yes. Business billing and cost allocation can help organize travel expenses and assign costs appropriately.",
  },
  {
    question: "Can admins track employee rides?",
    answer:
      "Yes. Authorized administrators can access appropriate journey visibility and business travel information.",
  },
  {
    question: "Do these solutions guarantee ride availability?",
    answer:
      "Availability depends on the service, location, timing, and applicable business arrangements. Scheduled solutions can help with planning and capacity assurance.",
  },
  {
    question: "Do I need to create an account to compare solutions?",
    answer:
      "No. You can compare the available business solutions before deciding which option is right for your organization.",
  },
  {
    question: "Where do existing customers go for help?",
    answer:
      "Existing customers can use the appropriate Zoiko business support channels for assistance with their account, bookings, and business transportation needs.",
  },
];

export default function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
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
      { threshold: 0.12 }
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
      <div className="mx-auto flex w-full max-w-[1760px] flex-col items-center px-5 sm:px-8 lg:px-16 xl:px-24">
        {/* Header */}
        <div
          className={`flex w-full flex-col items-center gap-3.5 text-center transition-all duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold leading-5 tracking-tight text-gray-500">
            QUESTIONS
          </p>

          <h2 className="text-3xl font-bold leading-tight text-black sm:text-4xl">
            Solutions, answered
          </h2>
        </div>

        {/* FAQ List */}
        <div className="mt-8 w-full max-w-[906px] sm:mt-10">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className={`border-b border-yellow-300 transition-all duration-700 ease-out ${
                  visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
                style={{
                  transitionDelay: `${150 + index * 70}ms`,
                }}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center justify-between gap-6 py-5 text-left transition-all duration-300 hover:px-2"
                >
                  <span className="text-sm font-semibold leading-6 text-blue-950 sm:text-base">
                    {faq.question}
                  </span>

                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xl font-normal text-orange-500 transition-all duration-300 ${
                      isOpen
                        ? "rotate-45 bg-orange-50"
                        : "rotate-0 bg-transparent"
                    }`}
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
                    <p className="pb-5 pr-10 text-sm leading-6 text-gray-600 sm:text-base">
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