"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const faqs = [
  {
    question: "What's the difference between the ride options?",
    answer:
      "Each option differs in typical passenger capacity, vehicle type and, where offered, extra comforts like legroom or a top-rated driver. Exact capacity and current price are confirmed for your specific trip.",
  },
  {
    question: "Why don't I see a price until I enter a destination?",
    answer:
      "Price depends on your exact pickup, destination and current conditions, so we only show a real quote once we have your trip details — never an estimate made up in advance.",
  },
  {
    question: "Can I request an accessible vehicle in advance?",
    answer:
      "Yes — add your accessibility or assistance needs before selecting an option, and only vehicles that match will remain eligible.",
  },
  {
    question: "What happens if my quote expires while I'm deciding?",
    answer:
      "We'll mark it expired and refresh it automatically, keeping your pickup and destination in place so you don't have to start over.",
  },
];

const quickLinks = [
  { label: "Get a ride", href: "/get-a-ride" },
  { label: "Schedule a ride", href: "/schedule-ride" },
  { label: "Airport rides", href: "/airport-rides" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Download the app", href: "/download-app" },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(section);
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -60px 0px",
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
      className="w-full overflow-hidden font-['Space_Grotesk']"
    >
      {/* ===== DESKTOP (unchanged) ===== */}
      <div className="hidden bg-white py-16 sm:py-20 lg:block lg:py-24">
      <div className="mx-auto flex w-full max-w-[1160px] flex-col px-5 sm:px-8 lg:px-10">
        {/* HEADER */}
        <div
          className={`flex flex-col items-center gap-3.5 pb-10 text-center transition-all duration-700 ease-out motion-reduce:transition-none sm:pb-11 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold uppercase leading-5 tracking-tight text-blue-600">
            QUESTIONS
          </p>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl">
            Frequently asked
          </h2>
        </div>

        {/* FAQ LIST */}
        <div
          className={`w-full border-b border-slate-200 transition-all delay-150 duration-700 ease-out motion-reduce:transition-none ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className="group border-t border-slate-200 first:border-t-0"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 px-1 py-5 text-left transition-colors duration-300 hover:bg-slate-50 sm:py-5"
                >
                  <span
                    className={`text-sm font-semibold leading-6 transition-colors duration-300 sm:text-base ${
                      isOpen
                        ? "text-blue-600"
                        : "text-gray-900 group-hover:text-blue-600"
                    }`}
                  >
                    {faq.question}
                  </span>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xl font-normal leading-8 text-slate-600 transition-all duration-300 ${
                      isOpen
                        ? "rotate-45 bg-slate-100 text-blue-600"
                        : "rotate-0 group-hover:bg-slate-100"
                    }`}
                  >
                    +
                  </span>
                </button>

                {/* ANSWER */}
                <div
                  className={`grid transition-all duration-400 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p
                      className={`max-w-[680px] px-1 pb-5 text-sm font-normal leading-6 text-slate-600 transition-transform duration-400 ${
                        isOpen ? "translate-y-0" : "-translate-y-2"
                      }`}
                    >
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div
          className={`mt-10 flex flex-col gap-6 rounded-3xl bg-gray-800 px-6 py-8 transition-all delay-300 duration-700 ease-out motion-reduce:transition-none sm:px-10 sm:py-10 lg:flex-row lg:items-center lg:justify-between lg:px-14 lg:py-12 ${
            isVisible
              ? "translate-y-0 scale-100 opacity-100"
              : "translate-y-10 scale-[0.98] opacity-0"
          }`}
        >
          <div className="flex flex-col gap-2">
            <h3 className="text-2xl font-bold leading-8 text-white sm:text-3xl">
              Your ride, right when you need it.
            </h3>

            <p className="text-sm font-normal leading-6 text-white/90 sm:text-base">
              Enter a trip above to see options currently offered near you.
            </p>
          </div>

          <Link
            href="#compare-options"
            className="w-fit shrink-0 rounded-full bg-white px-5 py-2.5 text-sm font-bold leading-5 text-gray-800 transition-all duration-300 hover:-translate-y-1 hover:bg-slate-100 hover:shadow-lg active:translate-y-0 active:scale-95 motion-reduce:transform-none"
          >
            See ride options
          </Link>
        </div>

        {/* QUICK LINKS */}
        <div
          className={`mt-8 flex flex-wrap gap-3.5 transition-all delay-500 duration-700 ease-out motion-reduce:transition-none ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          {quickLinks.map((link, index) => (
            <Link
              key={link.label}
              href={link.href}
              className="rounded-full border border-slate-200 px-4 py-2.5 text-sm font-semibold leading-5 text-gray-900 transition-all duration-300 hover:-translate-y-0.5 hover:border-gray-900 hover:bg-slate-50 hover:shadow-sm active:translate-y-0 active:scale-95 motion-reduce:transform-none"
              style={{
                transitionDelay: isVisible ? `${index * 60}ms` : "0ms",
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
      </div>

      {/* ===== MOBILE (Figma mobile frames, nodes 1926:5694 + 1926:5607) ===== */}
      <div className="flex flex-col gap-3 border-t border-[#eef0f6] bg-white px-5 py-[70px] lg:hidden">
        <p className="font-['Inter'] text-[11px] font-bold text-[#2451ff]">
          QUESTIONS
        </p>
        <h2 className="font-['Inter'] text-xl font-extrabold leading-[25.6px] tracking-[-0.2px] text-[#0f1222]">
          Frequently asked
        </h2>

        <div className="border-t border-[#e4e7f0]">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question} className="border-b border-[#e4e7f0]">
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-4 text-left"
                >
                  <span className="font-['Inter'] text-sm font-bold leading-[19.6px] text-black">
                    {faq.question}
                  </span>
                  <span
                    className={`flex size-[22px] shrink-0 items-center justify-center rounded-full border border-[#e4e7f0] font-['Inter'] text-sm font-bold text-[#5a6178] transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <p className="max-w-[640px] pb-4 font-['Inter'] text-[13px] leading-6 text-[#5a6178]">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div
          className="mt-2 flex flex-col gap-[9.3px] rounded-[20px] px-5 pt-[25px] pb-[26px]"
          style={{
            backgroundImage:
              "linear-gradient(159.5deg, rgb(24, 26, 44) 0.4%, rgb(48, 53, 97) 103%)",
          }}
        >
          <h3 className="text-center font-['Inter'] text-[19px] font-extrabold tracking-[-0.19px] text-white">
            Your ride, right when you need it.
          </h3>
          <p className="pb-2.5 text-center font-['Inter'] text-[13px] leading-[19.5px] text-[#dce4ff]">
            Enter a trip above to see options currently offered near you.
          </p>
          <Link
            href="#compare-options"
            className="w-full rounded-xl bg-white px-5 py-3.5 text-center font-['Inter'] text-sm font-extrabold text-[#1636b8]"
          >
            See ride options
          </Link>
        </div>
      </div>
    </section>
  );
}