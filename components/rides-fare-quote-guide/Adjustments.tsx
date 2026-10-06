"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const adjustmentSteps = [
  {
    number: "1",
    title: "A governed reason occurs",
    description: (
      <>
        E.g. wait time or a toll — categories only,
        <br className="hidden sm:block" />
        never invented amounts.
      </>
    ),
  },
  {
    number: "2",
    title: "Policy governs it",
    description: (
      <>
        Adjustment classes are defined by
        <br className="hidden sm:block" />
        policy, applied consistently.
      </>
    ),
  },
  {
    number: "3",
    title: "Evidence is recorded",
    description: (
      <>
        Your receipt reflects exactly what was
        <br className="hidden sm:block" />
        applied, and why.
      </>
    ),
  },
  {
    number: "4",
    title: "Support if you disagree",
    description: (
      <>
        Route to Rider support — not a form on
        <br className="hidden sm:block" />
        this page.
      </>
    ),
  },
];

export default function Adjustments() {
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
        threshold: 0.1,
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
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-6">

        {/* HEADER */}
        <div className="flex flex-col items-start gap-3.5">
          <div>
            <p className="text-xs font-semibold leading-5 tracking-tight text-blue-600">
              POST-TRIP ADJUSTMENTS
            </p>

            <h2 className="mt-2 max-w-[900px] text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl">
              When your final fare can differ from the quote.
            </h2>
          </div>

          <p className="max-w-[500px] text-base leading-6 text-slate-600">
            Only specific, governed categories — never a silent rewrite
            <br className="hidden sm:block" />
            of what you accepted.
          </p>
        </div>

        {/* STEPS */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {adjustmentSteps.map((step, index) => (
            <div
              key={step.title}
              className="group min-w-0"
              style={{
                transitionDelay: `${index * 70}ms`,
              }}
            >
              <div className="flex min-h-[190px] flex-col rounded-xl border border-gray-200 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_12px_30px_rgba(0,0,0,0.07)]">

                {/* NUMBER */}
                <div className="flex size-6 items-center justify-center rounded-xl bg-gray-100 transition-transform duration-300 group-hover:scale-110">
                  <span className="text-xs font-bold leading-5 text-blue-600">
                    {step.number}
                  </span>
                </div>

                {/* TITLE */}
                <h3 className="mt-2 pt-1 text-base font-bold leading-6 text-gray-900">
                  {step.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="mt-1 text-sm leading-5 text-slate-600">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* BUTTONS */}
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="#sample-receipt"
            className="rounded-full border border-gray-900 px-5 py-2.5 text-sm font-bold leading-6 text-gray-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-900 hover:text-white hover:shadow-md"
          >
            View receipt
          </Link>

          <Link
            href="/rider-support"
            className="rounded-full px-5 py-2.5 text-sm font-bold leading-6 text-blue-600 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-50"
          >
            Rider support →
          </Link>
        </div>

      </div>
    </section>
  );
}