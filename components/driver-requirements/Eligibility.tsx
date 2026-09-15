"use client";

import { useEffect, useRef, useState } from "react";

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

  return (
    <section
      ref={sectionRef}
      className="
        w-full
        bg-white
        font-['Space_Grotesk']
        px-5
        py-16
        sm:px-8
        sm:py-20
        lg:px-16
        xl:px-36
      "
    >
      <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-10">
        {/* HEADING */}
        <div
          className={`
            translate-y-6
            transition-all
            duration-700
            ease-out
            ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "opacity-0"
            }
          `}
        >
          <h2
            className="
              text-center
              text-4xl
              font-bold
              leading-10
              tracking-[-0.02em]
              text-[#102A43]
            "
          >
            How eligibility works
          </h2>
        </div>

        {/* STEPS */}
        <div className="flex w-full flex-col gap-4">
          <div
            className="
              relative
              flex
              w-full
              flex-col
              items-center
              gap-8
              pb-8
              sm:flex-row
              sm:items-start
              sm:gap-3
            "
          >
            {/* CONNECTING LINE */}
            <div
              className={`
                pointer-events-none
                absolute
                left-[10%]
                right-[10%]
                top-[28px]
                hidden
                h-0.5
                origin-left
                bg-[#245DFF]
                transition-transform
                duration-1000
                ease-out
                sm:block
                ${
                  isVisible
                    ? "scale-x-100"
                    : "scale-x-0"
                }
              `}
            />

            {steps.map((step, index) => (
              <div
                key={step.number}
                className={`
                  group
                  relative
                  z-10
                  flex
                  w-full
                  flex-col
                  items-center
                  gap-4
                  transition-all
                  duration-700
                  ease-out
                  sm:w-1/5
                  ${
                    isVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-6 opacity-0"
                  }
                `}
                style={{
                  transitionDelay: `${100 + index * 100}ms`,
                }}
              >
                {/* NUMBER CIRCLE */}
                <div
                  className="
                    relative
                    flex
                    h-14
                    w-14
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    bg-[#245DFF]
                    outline
                    outline-4
                    outline-offset-[-4px]
                    outline-white
                    shadow-[0_0_0_2px_rgba(36,93,255,1)]
                    transition-all
                    duration-300
                    ease-out
                    group-hover:-translate-y-1
                    group-hover:scale-105
                    group-hover:shadow-[0_8px_20px_rgba(36,93,255,0.25)]
                  "
                >
                  <span
                    className="
                      relative
                      z-10
                      text-center
                      text-lg
                      font-bold
                      leading-7
                      text-white
                    "
                  >
                    {step.number}
                  </span>
                </div>

                {/* STEP TITLE */}
                <div className="flex w-full flex-col items-center">
                  <span
                    className="
                      text-center
                      text-sm
                      font-semibold
                      leading-5
                      text-[#102A43]
                      transition-all
                      duration-300
                      group-hover:-translate-y-0.5
                      group-hover:text-[#245DFF]
                    "
                  >
                    {step.title}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* INFORMATION BOX */}
          <div
            className={`
              translate-y-6
              rounded-xl
              border
              border-[#BFE3FF]
              bg-[#F1F9FF]
              p-5
              transition-all
              duration-700
              ease-out
              ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "opacity-0"
              }
            `}
            style={{
              transitionDelay: "650ms",
            }}
          >
            <p className="text-center text-sm font-normal leading-5 text-[#245DFF]">
              Meeting the published requirements is part of the application
              process. Driver readiness is confirmed only after approved
              onboarding checks are completed.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}