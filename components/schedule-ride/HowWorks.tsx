"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    number: "1",
    title: "Add trip",
    description: (
      <>
        Enter pickup and destination
        <br />
        so we can check what&apos;s
        <br />
        possible for that route.
      </>
    ),
    tag: "Your input",
  },
  {
    number: "2",
    title: "Choose pickup time",
    description: (
      <>
        Pick from times allowed by
        <br />
        current policy for that trip and
        <br />
        market.
      </>
    ),
    tag: "Your input",
  },
  {
    number: "3",
    title: "Compare options",
    description: (
      <>
        See eligible ride types against
        <br />
        a current, versioned quote.
      </>
    ),
    tag: "System truth",
  },
  {
    number: "4",
    title: "Review and book",
    description: (
      <>
        Confirm details once —
        <br />
        booking is retry-safe and
        <br />
        won&apos;t duplicate.
      </>
    ),
    tag: "Your input",
  },
  {
    number: "5",
    title: "Track readiness",
    description: (
      <>
        Capacity and driver
        <br />
        assignment progress
        <br />
        independently after booking.
      </>
    ),
    tag: "System truth",
  },
];

export default function HowWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const mobileSteps = [
    {
      number: "1",
      title: "Add trip",
      description: "Enter pickup and destination so we can check what's possible for that route.",
      tag: "YOUR INPUT",
      tagStyle: "bg-[#eef0fd] text-[#2457ff]",
      hasLine: true,
    },
    {
      number: "2",
      title: "Choose pickup time",
      description: "Pick from times allowed by current policy for that trip and market.",
      tag: "YOUR INPUT",
      tagStyle: "bg-[#eef0fd] text-[#2457ff]",
      hasLine: true,
    },
    {
      number: "3",
      title: "Compare options",
      description: "See eligible ride types against a current, versioned quote.",
      tag: "SYSTEM TRUTH",
      tagStyle: "bg-[#eae8e3] text-[#565a66]",
      hasLine: true,
    },
    {
      number: "4",
      title: "Review and book",
      description: "Confirm details once booking is retry-safe and won't duplicate.",
      tag: "YOUR INPUT",
      tagStyle: "bg-[#eef0fd] text-[#2457ff]",
      hasLine: true,
    },
    {
      number: "5",
      title: "Track readiness",
      description: "Capacity and driver assignment progress independently after booking.",
      tag: "SYSTEM TRUTH",
      tagStyle: "bg-[#eae8e3] text-[#565a66]",
      hasLine: false,
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#f3f4f6] font-['Space_Grotesk']"
    >
      {/* ===== DESKTOP (unchanged) ===== */}
      <div className="hidden border-b border-stone-200 bg-white lg:block">
        <div className="mx-auto w-full max-w-[1440px] px-6 py-16 sm:px-8 lg:px-16 xl:px-36">
          {/* Header */}
          <div
            className={`max-w-[640px] transition-all duration-700 ease-out ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-tight text-blue-600">
              HOW IT WORKS
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-10 text-neutral-900 sm:text-4xl">
              How scheduling works
            </h2>

            <p className="mt-2 text-base font-normal leading-6 text-gray-600">
              A future trip moves through the same governed steps every time,
              from intent to a ride you can rely on.
            </p>
          </div>

          {/* Steps */}
          <div className="relative mt-11">
            {/* Desktop connecting line */}
            <div className="absolute left-[44px] right-[44px] top-[22px] hidden h-0.5 bg-gradient-to-r from-stone-200 via-stone-200 to-transparent lg:block" />

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
              {steps.map((step, index) => (
                <div
                  key={step.number}
                  className={`relative px-3.5 transition-all duration-700 ease-out ${
                    visible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-10 opacity-0"
                  }`}
                  style={{
                    transitionDelay: visible
                      ? `${index * 120}ms`
                      : "0ms",
                  }}
                >
                  {/* Step number */}
                  <div className="group relative z-10 flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-base font-bold text-white outline outline-2 outline-offset-[-2px] outline-blue-600 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-lg">
                    {step.number}
                  </div>

                  {/* Content */}
                  <div className="mt-4">
                    <h3 className="text-base font-bold leading-5 text-neutral-900 transition-colors duration-300">
                      {step.title}
                    </h3>

                    <p className="mt-2.5 text-sm font-normal leading-5 text-gray-600">
                      {step.description}
                    </p>

                    {/* Tag */}
                    <span className="mt-3 inline-flex rounded-full bg-stone-100 px-2 py-1 text-xs font-semibold leading-4 text-zinc-400 transition-all duration-300 hover:-translate-y-0.5 hover:bg-stone-200">
                      {step.tag}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ===== MOBILE (Figma mobile frame, node 1911:789) ===== */}
      <div className="flex flex-col gap-3 px-5 py-20 lg:hidden">
        <p className="font-['Inter'] text-[11px] font-bold tracking-[0.88px] text-[#2457ff]">
          HOW IT WORKS
        </p>

        <div className="flex flex-col gap-1.5 pt-0.5">
          <h2 className="font-['Space_Grotesk'] text-[20px] leading-[31px] font-bold text-[#1a1b24]">
            How scheduling works
          </h2>
          <p className="font-['Inter'] text-[13px] leading-[20.15px] text-[#565a66]">
            A future trip moves through the same governed steps every time,
            from intent to a ride you can rely on.
          </p>
        </div>

        <div className="flex flex-col pt-3">
          {mobileSteps.map((step) => (
            <div key={step.number} className="flex gap-3.5">
              <div className="flex flex-col items-center self-stretch">
                <div className="flex size-[26px] shrink-0 items-center justify-center rounded-full bg-[#2457ff] font-['Inter'] text-xs font-bold text-white">
                  {step.number}
                </div>
                {step.hasLine && (
                  <div className="my-1 w-0.5 flex-1 bg-[rgba(18,19,28,0.1)]" />
                )}
              </div>
              <div className="flex flex-col gap-1 pb-5">
                <h3 className="font-['Space_Grotesk'] text-[14.5px] font-bold text-[#1a1b24]">
                  {step.title}
                </h3>
                <p className="font-['Inter'] text-[12.5px] leading-[19.38px] text-[#565a66]">
                  {step.description}
                </p>
                <span
                  className={`mt-1 inline-flex self-start rounded-full px-2.5 py-[3px] font-['Inter'] text-[10px] font-bold tracking-[0.3px] ${step.tagStyle}`}
                >
                  {step.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}