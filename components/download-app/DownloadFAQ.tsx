"use client";

import { useEffect, useRef, useState } from "react";

const faqItems = [
  {
    question: "Where can I download the Zoiko Rides app?",
    answer:
      "You can download the Zoiko Rides app from the supported app store for your device. Use the platform buttons or QR code above to continue to the appropriate destination.",
  },
  {
    question: "Is Zoiko Rides available on iPhone?",
    answer:
      "Yes. If the Zoiko Rides app is available for your region and device, you can download it through the supported iOS app store.",
  },
  {
    question: "Is there an Android app?",
    answer:
      "Yes. Android users can download the Zoiko Rides app through the supported Android app store when it is available in their region.",
  },
  {
    question: "Can I scan a QR code to get the app?",
    answer:
      "Yes. The QR code provides a quick way to reach the appropriate app or platform destination. You can also use the platform buttons directly.",
  },
  {
    question: "Can I open the app if it's already installed?",
    answer:
      "Yes. If the app is already installed and the link supports app opening on your device, you can continue directly to the app.",
  },
  {
    question: "Do I have to install the app to get a ride?",
    answer:
      "Not necessarily. Depending on the available service in your area, you may be able to continue using the web experience without installing the app.",
  },
  {
    question: "What iOS or Android version do I need?",
    answer:
      "Minimum device and operating-system requirements are only listed once they have been confirmed. We don't guess version numbers.",
  },
  {
    question: "Is the app available in my country?",
    answer:
      "App availability and ride-service availability can differ by region. Check the available locations and the relevant app store for your country.",
  },
];

export default function DownloadFAQ() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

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
        rootMargin: "0px 0px -50px 0px",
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
      className="w-full bg-white py-20"
    >
      <div className="mx-auto flex w-full max-w-[1760px] flex-col items-center gap-12 px-6 sm:px-10 lg:px-20 xl:px-36">

        {/* Header */}
        <div
          className={`flex w-full flex-col items-center gap-3.5 transition-all duration-700 ease-out motion-reduce:transition-none ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          {/* Label */}
          <div className="flex w-full flex-col items-center">
            <div className="w-full text-center font-['Space_Grotesk'] text-xs font-semibold leading-5 tracking-tight text-zinc-500">
              QUESTIONS
            </div>
          </div>

          {/* Heading */}
          <div className="flex w-full flex-col items-center">
            <h2 className="w-full text-center font-['Space_Grotesk'] text-3xl font-bold leading-10 text-zinc-900 sm:text-4xl">
              Download, answered
            </h2>
          </div>
        </div>

        {/* FAQ */}
        <div className="flex w-full flex-col pt-0 pb-4">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.question}
                className={`border-b border-stone-200 transition-all duration-700 ease-out motion-reduce:transition-none ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
                style={{
                  transitionDelay: `${150 + index * 100}ms`,
                }}
              >
                {/* Question */}
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                >
                  <span className="font-['Space_Grotesk'] text-sm font-semibold leading-6 text-zinc-900 sm:text-base">
                    {item.question}
                  </span>

                  {/* Plus / Minus */}
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center font-['Space_Grotesk'] text-xl font-normal leading-6 text-blue-600 transition-transform duration-300 ${
                      isOpen ? "rotate-45" : "rotate-0"
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>

                {/* Answer */}
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-3xl pb-5 pr-10 font-['Space_Grotesk'] text-sm font-normal leading-6 text-zinc-600">
                      {item.answer}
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