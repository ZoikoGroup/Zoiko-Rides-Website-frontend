"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How do I book a ride for an employee?",
    answer:
      "Admins and designated delegates can book rides on behalf of rostered employees through the Business console or mobile app. Navigate to 'Book a Ride', select the passenger from your team directory, input pickup and drop-off locations, choose an approved vehicle tier, and select whether to attribute the trip to a specific project or cost center.",
  },
  {
    question: "Can I manage a ride on behalf of someone else?",
    answer:
      "Yes. Organization administrators and assigned delegates have permissions to monitor live status, view estimated arrival times, and communicate with dispatch or support on behalf of travelers, while preserving rider personal privacy.",
  },
  {
    question: "How do I change or cancel an upcoming business ride?",
    answer:
      "Open your Business account and select the upcoming trip from 'Trips & live journeys'. You can update pickup notes, adjust schedule times, or cancel the ride prior to driver dispatch in accordance with your organization's cancellation policy.",
  },
  {
    question: "Where do I manage an in-progress business trip?",
    answer:
      "Real-time trip tracking is available directly in the 'Trips & live journeys' tab of your Business account. Live maps, route progression, and driver contact options remain active until destination drop-off.",
  },
  {
    question:
      "What should I do if a business ride is delayed, canceled or cannot be fulfilled?",
    answer:
      "If a ride is delayed, check live vehicle telemetry in the app. If a ride is unexpectedly canceled or no driver arrives, follow the instant rebooking workflow to dispatch an alternative vehicle or contact Business Support for priority assistance.",
  },
];

export default function BookManageTravelFaqSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toggleFAQ = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section
      ref={sectionRef}
      className={`w-full bg-[#F8FAFC] px-5 py-16 transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-20 xl:px-0 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto w-full max-w-[860px]">
        {/* Header */}
        <h2 className="text-center font-['Space_Grotesk'] text-3xl font-bold leading-tight text-[#0B1528] sm:text-4xl">
          Frequently asked questions
        </h2>

        {/* Accordions */}
        <div className="mt-10 flex flex-col gap-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(idx)}
                  className="flex w-full items-center justify-between p-6 text-left"
                >
                  <span className="font-['Space_Grotesk'] text-base font-bold text-[#0B1528] sm:text-lg">
                    {faq.question}
                  </span>
                  <div
                    className={`ml-4 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-50 text-gray-500 transition-transform duration-300 ${
                      isOpen ? "rotate-180 bg-blue-50 text-[#2563EB]" : ""
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden px-6 pb-6 pt-1">
                    <p className="font-['Inter'] text-sm font-normal leading-6 text-[#334155] sm:text-base">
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
