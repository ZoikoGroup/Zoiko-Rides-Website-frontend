"use client";

import { useEffect, useRef } from "react";

const steps = [
  {
    number: "1",
    title: "Choose Your Market",
  },
  {
    number: "2",
    title: "Verify Identity",
  },
  {
    number: "3",
    title: "Submit Documents",
  },
  {
    number: "4",
    title: "Vehicle Check",
  },
  {
    number: "5",
    title: "Ready to Drive",
  },
];

export default function Eligibility() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const elements = section.querySelectorAll(".eligibility-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white px-5 py-16 sm:px-8 sm:py-[72px] lg:px-10 xl:px-16"
    >
      <div className="mx-auto flex w-full max-w-[1160px] flex-col">
        {/* Heading */}
        <div className="eligibility-reveal translate-y-6 text-center opacity-0 transition-all duration-700 ease-out">
          <h2 className="font-inter text-[30px] font-bold leading-[38px] tracking-[-0.02em] text-[#102A43] sm:text-[34px] sm:leading-[40px]">
            How eligibility works
          </h2>
        </div>

        {/* Timeline */}
        <div className="mt-8 sm:mt-9">
          <div className="relative">
            {/* Middle connecting line */}
            <div className="pointer-events-none absolute left-[8.5%] right-[8.5%] top-[28px] hidden h-[2px] bg-[#245DFF] lg:block" />

            {/* Steps */}
            <div className="relative grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
              {steps.map((step, index) => (
                <div
                  key={step.number}
                  className="eligibility-reveal group flex translate-y-6 flex-col items-center opacity-0 transition-all duration-700 ease-out"
                  style={{
                    transitionDelay: `${150 + index * 100}ms`,
                  }}
                >
                  {/* Circle */}
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-white bg-[#245DFF] shadow-[0_0_0_2px_#245DFF] transition-transform duration-300 group-hover:scale-105">
                    <span className="font-inter text-lg font-bold leading-7 text-white">
                      {step.number}
                    </span>
                  </div>

                  {/* Title */}
                  <div className="mt-4 flex min-h-[20px] w-full items-center justify-center px-2">
                    <span className="font-inter text-center text-sm font-semibold leading-5 text-[#102A43] transition-colors duration-300 group-hover:text-[#245DFF]">
                      {step.title}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Information Box */}
          <div
            className="eligibility-reveal mt-8 translate-y-6 rounded-xl border border-[#B8DFFF] bg-[#F4F9FF] px-5 py-4 text-center opacity-0 transition-all duration-700 ease-out sm:mt-9 sm:px-6 sm:py-[15px]"
            style={{
              transitionDelay: "650ms",
            }}
          >
            <p className="font-inter text-xs font-normal leading-5 text-[#245DFF] sm:text-[13px]">
              Meeting the published requirements is part of the application
              process. Driver readiness is confirmed only after approved
              onboarding checks are completed.
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .font-inter {
          font-family:
            Inter,
            ui-sans-serif,
            system-ui,
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            sans-serif;
        }

        .eligibility-reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        @media (prefers-reduced-motion: reduce) {
          .eligibility-reveal,
          .eligibility-reveal.is-visible {
            opacity: 1;
            transform: none;
            transition: none !important;
          }

          .group:hover {
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}