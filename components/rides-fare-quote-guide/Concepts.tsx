"use client";

import { useEffect, useRef, useState } from "react";

const concepts = [
  {
    number: "1",
    title: "Quote",
    description:
      "A versioned commercial proposal for your trip. It can expire before you book.",
  },
  {
    number: "2",
    title: "Accepted booking",
    description:
      "Once accepted, the commercial basis is set — your promise and ours.",
  },
  {
    number: "3",
    title: "Final fare",
    description:
      "Calculated after your trip within the rules already accepted — never invented after the fact.",
  },
];

export default function Concepts() {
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
      {
        threshold: 0.15,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`overflow-hidden bg-white px-5 py-16 font-['Space_Grotesk'] transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-20 xl:px-0 ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto w-full max-w-[1280px]">

        {/* HEADER */}
        <div className="flex flex-col items-start gap-3.5">
          <div>
            <p className="text-xs font-semibold leading-5 tracking-tight text-blue-600">
              THE SHORT VERSION
            </p>

            <h2 className="mt-2 text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl">
              Three concepts, never one thing.
            </h2>
          </div>

          <p className="max-w-[400px] text-base leading-6 text-slate-600">
            Most pricing confusion comes from treating these as the same step.
            They&apos;re not.
          </p>
        </div>

        {/* CONCEPTS */}
        <div className="mt-8 flex flex-col items-center gap-4 lg:flex-row lg:justify-center lg:gap-4">
          {concepts.map((concept, index) => (
            <div
              key={concept.number}
              className="flex w-full max-w-[360px] items-center lg:w-auto lg:max-w-none"
            >
              {/* CARD */}
              <div className="group flex min-h-[210px] w-full flex-col items-center rounded-2xl border border-gray-200 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_35px_rgba(0,0,0,0.08)]">

                {/* NUMBER */}
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 transition-all duration-300 group-hover:bg-blue-50">
                  <span className="text-base font-bold leading-6 text-blue-600">
                    {concept.number}
                  </span>
                </div>

                {/* TITLE */}
                <h3 className="mt-3 text-center text-base font-bold leading-6 text-gray-900">
                  {concept.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="mt-1.5 max-w-[290px] text-center text-sm leading-5 text-slate-600">
                  {concept.description}
                </p>
              </div>

              {/* DESKTOP ARROW */}
              {index < concepts.length - 1 && (
                <div className="hidden w-5 shrink-0 items-center justify-center lg:flex">
                  <span className="text-xl leading-9 text-slate-500 transition-transform duration-300 hover:translate-x-1">
                    →
                  </span>
                </div>
              )}

              {/* MOBILE ARROW */}
              {index < concepts.length - 1 && (
                <div className="flex h-8 shrink-0 items-center justify-center lg:hidden">
                  <span className="text-xl leading-9 text-slate-500">
                    ↓
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}