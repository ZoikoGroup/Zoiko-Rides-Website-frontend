"use client";

import { useEffect, useRef, useState } from "react";

const lifecycleSteps = [
  {
    number: "1",
    title: "Created",
    description: (
      <>
        A proposal is
        <br />
        generated for
        <br />
        your trip.
      </>
    ),
    active: true,
  },
  {
    number: "2",
    title: "Valid",
    description: (
      <>
        Bookable for a
        <br />
        short window.
      </>
    ),
    active: true,
  },
  {
    number: "✕",
    title: "Expired",
    description: (
      <>
        No longer
        <br />
        bookable at that
        <br />
        quote.
      </>
    ),
    active: false,
  },
  {
    number: "3",
    title: "Accepted",
    description: (
      <>
        You confirm —
        <br />
        the basis is set.
      </>
    ),
    active: true,
  },
  {
    number: "4",
    title: "Booked",
    description: (
      <>
        Trip proceeds on
        <br />
        accepted terms.
      </>
    ),
    active: true,
  },
];

export default function Lifecycle() {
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
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_470px] lg:gap-14">

          {/* LEFT CONTENT */}
          <div className="flex min-w-0 flex-col items-start gap-6">
            <div className="flex w-full flex-col items-start gap-6">

              {/* EYEBROW */}
              <p className="text-xs font-semibold leading-5 tracking-tight text-blue-600">
                QUOTE LIFECYCLE
              </p>

              <div className="flex w-full flex-col items-start gap-3">

                {/* HEADING */}
                <h2 className="text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl">
                  From proposal to booking
                </h2>

                {/* DESCRIPTION */}
                <p className="max-w-[540px] text-base leading-6 text-slate-600">
                  A quote moves through a small number of states. This is the
                  <br className="hidden sm:block" />
                  general shape — your live quote shows its own real-time
                  status.
                </p>

              </div>
            </div>

            {/* LIFECYCLE CARD */}
            <div className="w-full pt-3.5">
              <div className="w-full rounded-2xl bg-gray-100 px-5 py-8 sm:px-7 sm:py-9">

                {/* DESKTOP TIMELINE */}
                <div className="relative hidden items-start justify-between md:flex">

                  {/* LINE */}
                  <div className="absolute left-[9%] right-[9%] top-[18px] h-0.5 bg-gray-300" />

                  {lifecycleSteps.map((step, index) => (
                    <LifecycleStep
                      key={step.title}
                      {...step}
                      index={index}
                    />
                  ))}
                </div>

                {/* MOBILE TIMELINE */}
                <div className="flex flex-col gap-6 md:hidden">
                  {lifecycleSteps.map((step, index) => (
                    <div
                      key={step.title}
                      className="flex items-start gap-4"
                    >
                      <div className="relative flex shrink-0 flex-col items-center">
                        <div
                          className={`flex size-9 items-center justify-center rounded-full bg-white text-xs font-bold outline outline-2 outline-offset-[-2px] transition-all duration-300 ${
                            step.active
                              ? "text-blue-600 outline-blue-600"
                              : "text-slate-500 outline-gray-300"
                          }`}
                        >
                          {step.number}
                        </div>

                        {index < lifecycleSteps.length - 1 && (
                          <div className="mt-1 h-12 w-0.5 bg-gray-300" />
                        )}
                      </div>

                      <div className="pt-1">
                        {/* MOBILE TITLE */}
                        <h3 className="text-base font-bold leading-6 text-gray-900">
                          {step.title}
                        </h3>

                        {/* MOBILE DESCRIPTION */}
                        <p className="mt-1 text-sm leading-5 text-slate-600">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="group w-full overflow-hidden rounded-2xl">
            <img
              src="/images/rides-fare-quote-guide/quote-lifecycle.png"
              alt="Quote lifecycle"
              className="h-auto w-full rounded-2xl object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>

        </div>
      </div>
    </section>
  );
}

function LifecycleStep({
  number,
  title,
  description,
  active,
  index,
}: {
  number: string;
  title: string;
  description: React.ReactNode;
  active: boolean;
  index: number;
}) {
  return (
    <div
      className="group relative z-10 flex w-24 flex-col items-center gap-1 text-center transition-transform duration-300 hover:-translate-y-1"
      style={{
        transitionDelay: `${index * 60}ms`,
      }}
    >
      {/* NUMBER */}
      <div
        className={`flex size-9 items-center justify-center rounded-full bg-white text-xs font-bold outline outline-2 outline-offset-[-2px] transition-all duration-300 group-hover:scale-110 ${
          active
            ? "text-blue-600 outline-blue-600"
            : "text-slate-500 outline-gray-300"
        }`}
      >
        {number}
      </div>

      {/* TITLE */}
      <h3 className="pt-1.5 text-base font-bold leading-6 text-gray-900">
        {title}
      </h3>

      {/* DESCRIPTION */}
      <p className="max-w-36 text-sm leading-5 text-slate-600">
        {description}
      </p>
    </div>
  );
}