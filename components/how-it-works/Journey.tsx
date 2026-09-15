"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  "Set pickup & destination",
  "See options & quote",
  "Review & confirm",
  "Get matched",
  "Meet your driver",
  "Take the trip",
  "Complete & follow up",
];

export default function Journey() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-hidden bg-white py-20 font-['Space_Grotesk'] sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1760px] px-5 sm:px-8 lg:px-16 xl:px-36">
        {/* Heading */}
        <div
          className={`flex flex-col gap-3.5 transition-all duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold uppercase leading-5 tracking-tight text-zinc-500">
            Journey at a glance
          </p>

          <h2 className="text-3xl font-bold leading-[1.08] tracking-tight text-zinc-900 sm:text-4xl lg:text-[46px]">
            Seven steps, start to finish
          </h2>
        </div>

        {/* Desktop Timeline */}
        <div className="relative mt-10 hidden lg:grid lg:grid-cols-7 lg:gap-4">
          {/* Connecting line */}
          <div
            className={`absolute left-[calc(100%/14)] right-[calc(100%/14)] top-4 h-px bg-zinc-200 transition-all duration-1000 ease-out ${
              visible ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
            }`}
          />

          {steps.map((step, index) => (
            <div
              key={step}
              className={`group relative flex min-w-0 flex-col items-start transition-all duration-700 ease-out ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
            >
              {/* Number */}
              <div className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-bold leading-5 text-white transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-blue-600/25">
                {index + 1}
              </div>

              {/* Text */}
              <div className="mt-4 pr-3">
                <p className="text-base font-bold leading-6 tracking-tight text-zinc-900 transition-colors duration-300 group-hover:text-blue-600">
                  {step}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile / Tablet Timeline */}
        <div className="relative mt-10 lg:hidden">
          {/* Vertical line */}
          <div
            className={`absolute bottom-4 left-4 top-4 w-px origin-top bg-zinc-200 transition-transform duration-1000 ${
              visible ? "scale-y-100" : "scale-y-0"
            }`}
          />

          <div className="flex flex-col gap-7">
            {steps.map((step, index) => (
              <div
                key={step}
                className={`group relative flex items-start gap-5 transition-all duration-700 ease-out ${
                  visible
                    ? "translate-x-0 opacity-100"
                    : "translate-x-8 opacity-0"
                }`}
                style={{
                  transitionDelay: `${index * 100}ms`,
                }}
              >
                {/* Number */}
                <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold leading-5 text-white transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-blue-600/25">
                  {index + 1}
                </div>

                {/* Text */}
                <div className="pt-1">
                  <p className="text-base font-bold leading-6 tracking-tight text-zinc-900 transition-colors duration-300 group-hover:text-blue-600">
                    {step}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}