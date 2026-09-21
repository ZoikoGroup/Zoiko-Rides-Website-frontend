"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    number: "1",
    title: "Plan your trip",
    description: (
      <>
        Pick your airport, direction, and
        <br className="hidden lg:block" />
        pickup or drop-off address.
      </>
    ),
  },
  {
    number: "2",
    title: "Add flight details",
    description: (
      <>
        Only if it&apos;s supported for your
        <br className="hidden lg:block" />
        airport — and always optional.
      </>
    ),
  },
  {
    number: "3",
    title: "Review options & quote",
    description: (
      <>
        Compare eligible rides with a
        <br className="hidden lg:block" />
        current quote and fee
        <br className="hidden lg:block" />
        disclosure.
      </>
    ),
  },
  {
    number: "4",
    title: "Confirm booking",
    description: (
      <>
        Review trip details, policy and
        <br className="hidden lg:block" />
        payment before you confirm.
      </>
    ),
  },
  {
    number: "5",
    title: "Follow updates",
    description: (
      <>
        Get assignment, pickup and
        <br className="hidden lg:block" />
        status updates as your trip
        <br className="hidden lg:block" />
        approaches.
      </>
    ),
  },
];

export default function Steps() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`w-full bg-white border-t border-stone-200 py-16 font-['Space_Grotesk'] transition-all duration-700 ease-out sm:py-20 lg:py-24 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 md:px-10 lg:px-12">
        {/* Heading */}
        <div className="flex flex-col items-start gap-2 sm:gap-3.5">
          <p className="text-xs font-semibold leading-5 tracking-tight text-blue-600 sm:text-zinc-500 uppercase">
            How it works
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-zinc-900">
            From airport to address, in five steps
          </h2>
        </div>

        {/* Mobile View (< lg) */}
        <div className="mt-8 flex flex-col lg:hidden">
          {steps.map((step) => (
            <div
              key={step.number}
              className="flex items-start gap-3.5 py-4 border-t border-stone-200 first:border-t-0"
            >
              <div className="flex size-7 shrink-0 items-center justify-center rounded-2xl bg-zinc-900 text-white text-xs font-semibold shadow-sm">
                {step.number}
              </div>
              <div className="flex flex-col gap-0.5">
                <h3 className="text-base font-semibold text-zinc-900">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm font-normal text-zinc-600 font-['Inter'] leading-5">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Grid (lg and above) */}
        <div className="mt-7 hidden lg:grid grid-cols-5 gap-5">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`group relative transition-all duration-700 ease-out ${
                visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
              style={{
                transitionDelay: visible ? `${index * 120}ms` : "0ms",
              }}
            >
              {/* Number + Connector */}
              <div className="flex items-center">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-2xl bg-blue-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-700">
                  <span className="text-center text-sm font-bold leading-5 text-white">
                    {step.number}
                  </span>
                </div>

                {/* Desktop connector */}
                {index < steps.length - 1 && (
                  <div className="ml-3 hidden h-px flex-1 bg-neutral-300 lg:block" />
                )}
              </div>

              {/* Text */}
              <div className="pt-2">
                <h3 className="text-base font-bold leading-6 text-zinc-900 transition-colors duration-300 group-hover:text-blue-600">
                  {step.title}
                </h3>
                <p className="mt-0 text-sm font-normal leading-5 text-zinc-600 font-['Inter']">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}