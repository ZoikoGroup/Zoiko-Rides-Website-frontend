"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const faqs = [
  {
    question: "How far in advance can I schedule a ride?",
    answer:
      "This depends on your pickup, destination and current market rules — we show exactly what's available once you enter your trip, rather than a single fixed window for everywhere.",
  },
  {
    question: "Does booking guarantee a driver?",
    answer:
      "A scheduled ride helps you plan ahead, but availability can depend on your pickup, destination and local market conditions. We show the applicable availability during booking.",
  },
  {
    question: "Can I change or cancel a scheduled ride?",
    answer:
      "Yes. You can change or cancel a scheduled ride according to the options and cancellation rules shown for your trip.",
  },
  {
    question: "How is the price determined?",
    answer:
      "Your price depends on factors such as the pickup location, destination, ride type, timing and current market conditions. The applicable price is shown before you confirm.",
  },
  {
    question: "Can I schedule an accessible vehicle?",
    answer:
      "Yes. Accessibility options are available where supported. You can select the appropriate vehicle or accessibility requirement while planning your ride.",
  },
];

export default function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState(0);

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
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#f3f4f6] font-['Space_Grotesk']"
    >
      {/* ===== DESKTOP (unchanged) ===== */}
      <div className="hidden bg-white py-16 sm:py-20 lg:block">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-36">
          {/* Heading */}
          <div
            className={`flex w-full max-w-[640px] flex-col items-center gap-3 text-center transition-all duration-700 ease-out ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <span className="text-xs font-semibold leading-5 tracking-tight text-blue-600">
              QUESTIONS
            </span>

            <h2 className="text-3xl font-bold leading-tight text-neutral-900 sm:text-4xl">
              Frequently asked
            </h2>
          </div>

          {/* FAQ List */}
          <div
            className={`mt-10 w-full max-w-[760px] transition-all duration-700 delay-100 ease-out sm:mt-11 ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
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
                    className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors duration-200 hover:text-blue-600"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base font-bold leading-6 text-black transition-colors duration-200">
                      {faq.question}
                    </span>

                    {/* Plus / Minus */}
                    <span
                      className={`relative flex h-5 w-5 shrink-0 items-center justify-center transition-transform duration-300 ${
                        isOpen ? "rotate-45" : "rotate-0"
                      }`}
                    >
                      <span className="absolute h-[1.5px] w-3 bg-neutral-900" />
                      <span className="absolute h-[1.5px] w-3 rotate-90 bg-neutral-900" />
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
                      <p className="max-w-[640px] pb-5 text-sm font-normal leading-5 text-gray-600">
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
            className={`relative mt-12 flex w-full flex-col items-center gap-3.5 overflow-hidden rounded-3xl px-5 py-12 text-center transition-all duration-700 delay-200 ease-out sm:mt-16 sm:px-12 sm:pt-16 sm:pb-12 ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            {/* CTA Background Image */}
            <div className="absolute inset-0">
              <img
                src="/images/schedule-ride/bg1.png"
                alt=""
                className="h-full w-full object-cover"
              />
            </div>

            {/* CTA Content */}
            <div className="relative z-10 flex w-full flex-col items-center gap-3.5">
              <h3 className="text-2xl font-bold leading-8 text-white sm:text-4xl">
                Your ride, right when you need it.
              </h3>

              <p className="w-full max-w-[480px] text-base font-normal leading-6 text-gray-300">
                Enter your trip to see scheduling options, or request a ride for
                right now.
              </p>

              <div className="flex w-full flex-col items-center justify-center gap-3 pt-3 sm:w-auto sm:flex-row sm:flex-wrap">
                <Link
                  href="#schedule-ride"
                  className="min-h-11 w-full rounded-full bg-blue-600 px-6 py-3 text-center text-base font-semibold leading-6 text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg active:translate-y-0 sm:w-auto"
                >
                  Schedule a ride
                </Link>

                <Link
                  href="/get-a-ride"
                  className="min-h-11 w-full rounded-full border border-white/50 px-6 py-3 text-center text-base font-semibold leading-6 text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 active:translate-y-0 sm:w-auto"
                >
                  Get a ride
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== MOBILE (Figma mobile frames, nodes 1911:1187 + 1911:1225) ===== */}
      <div className="flex flex-col items-center lg:hidden">
        <div className="flex w-full flex-col items-center gap-2 px-5 pt-[70px] pb-8">
          <p className="font-['Inter'] text-[11px] font-bold tracking-[0.88px] text-[#2457ff]">
            QUESTIONS
          </p>
          <h2 className="font-['Space_Grotesk'] text-[20px] leading-[31px] font-bold text-[#1a1b24]">
            Frequently asked
          </h2>

          <div className="w-full pt-2">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={faq.question}
                  className="border-b border-[rgba(18,19,28,0.1)]"
                >
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    className="flex w-full items-center justify-between gap-4 py-3.5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-['Inter'] text-[13.5px] font-semibold text-[#1a1b24]">
                      {faq.question}
                    </span>
                    <img
                      src="/images/schedule-ride/mobile-chevron-icon.svg"
                      alt=""
                      className={`size-4 shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-3.5 font-['Inter'] text-[12.5px] leading-[19.38px] text-[#565a66]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative flex w-full flex-col items-center gap-2 overflow-hidden px-5 py-[60px] text-center">
          <div className="absolute inset-0 bg-[#12131c]">
            <img
              src="/images/schedule-ride/mobile-final-cta-bg.jpg"
              alt=""
              className="h-full w-full object-cover opacity-10"
            />
          </div>

          <div className="relative flex w-full flex-col items-center gap-2">
            <h3 className="font-['Space_Grotesk'] text-[20px] leading-[31px] font-bold whitespace-nowrap text-white">
              Your ride, right when you need it
            </h3>
            <p className="font-['Inter'] text-[13px] leading-[20.15px] text-[#a7a9b8]">
              Enter your trip to see scheduling options, or<br />
              request a ride for right now.
            </p>

            <div className="flex w-full flex-col items-center gap-3 pt-3">
              <Link
                href="#schedule-ride"
                className="min-h-11 w-full rounded-full bg-[#2457ff] py-3.5 text-center font-['Inter'] text-sm font-bold text-white"
              >
                Schedule a ride
              </Link>
              <Link
                href="/get-a-ride"
                className="min-h-11 w-full rounded-full border border-[rgba(255,255,255,0.5)] py-3.5 text-center font-['Inter'] text-sm font-bold text-white"
              >
                Get a ride
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}