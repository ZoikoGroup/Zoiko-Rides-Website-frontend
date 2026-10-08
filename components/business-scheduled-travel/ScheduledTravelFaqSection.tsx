"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question:
      "What is the difference between a scheduled ride and a recurring ride?",
    answer:
      "A scheduled ride is a single, one-off booking made in advance for a specific date and time, such as an early morning airport pickup. A recurring ride repeats on a set schedule (e.g. daily, weekly, or specific weekdays) for regular journeys like employee commutes.",
  },
  {
    question:
      "How do I set up regular rides for a commute or recurring route?",
    answer:
      "Sign in to your Zoiko Rides Business account, navigate to Scheduled & recurring transport, and select 'Set up a series'. Specify the pickup location, destination, recurring days, pickup times, and series duration to configure your repeat commute.",
  },
  {
    question: "Is capacity guaranteed for scheduled business travel?",
    answer:
      "Advance scheduling reserves capacity in our planned fleet pool. Each ride progresses through structured lifecycle stages—from Requested and Capacity Reserved to Supply Confirmed and Driver Confirmed—visible in real time in your signed-in dashboard.",
  },
  {
    question: "When will a driver or vehicle be assigned?",
    answer:
      "Depending on the service level and market, a driver may be preassigned in advance or confirmed within the standard pre-trip dispatch window. You will see live driver and vehicle details in your trip view as soon as confirmation occurs.",
  },
  {
    question:
      "How do I change or cancel one occurrence versus the entire schedule?",
    answer:
      "When managing your schedule in the portal, select the specific trip date. You will be prompted to choose whether to change or cancel 'This occurrence only' (which leaves all subsequent rides unchanged) or 'The entire series' (which updates all future rides in the schedule).",
  },
];

export default function ScheduledTravelFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="w-full bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-12 xl:px-20">
      <div className="mx-auto max-w-[860px]">
        {/* Section Heading */}
        <div className="text-center">
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-[#0B1528] sm:text-4xl">
            Frequently asked questions
          </h2>
        </div>

        {/* Accordion FAQ Items */}
        <div className="mt-10 flex flex-col gap-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white transition-all hover:border-gray-300"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left transition-colors focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-['Space_Grotesk'] text-sm sm:text-base font-bold text-[#0B1528]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-800 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1">
                    <p className="font-['Inter'] text-sm leading-6 text-[#475569] sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
