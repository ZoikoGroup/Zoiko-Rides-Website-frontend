"use client";

import { useEffect, useRef, useState } from "react";

const capacityOptions = [
  {
    option: "Standard",
    passengers: "Up to 4",
    luggage: "1 standard bag",
    accessibility: "Not specified",
  },
  {
    option: "Comfort",
    passengers: "Up to 4",
    luggage: "2 standard bags",
    accessibility: "Not specified",
  },
  {
    option: "XL",
    passengers: "Up to 6",
    luggage: "4 standard bags",
    accessibility: "Not specified",
  },
  {
    option: "Accessible",
    passengers: "Confirmed at match",
    luggage: "Confirmed at match",
    accessibility: "Ramp / lift, where matched",
  },
];

export default function FitCapacity() {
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
        threshold: 0.15,
        rootMargin: "0px 0px -60px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-hidden bg-slate-50 py-16 font-['Space_Grotesk'] sm:py-20 lg:py-24"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-5 sm:px-8 lg:px-16 xl:px-24">
        {/* HEADER */}
        <div
          className={`flex w-full flex-col items-center gap-3 text-center transition-all duration-700 ease-out motion-reduce:transition-none ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <div className="flex flex-col items-center gap-3.5">
            <p className="text-xs font-semibold uppercase leading-5 tracking-tight text-blue-600">
              FIT &amp; CAPACITY
            </p>

            <h2 className="text-3xl font-bold leading-10 tracking-tight text-gray-900 sm:text-4xl">
              Choose by what it can carry.
            </h2>
          </div>

          <p
            className={`max-w-[815px] text-base font-normal leading-6 text-slate-600 transition-all delay-150 duration-700 ease-out motion-reduce:transition-none ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >
            Capacity figures shown are approved product data — never guessed
            from a photo. Unknown fields stay blank rather than estimated.
          </p>
        </div>

        {/* TABLE */}
        <div
          className={`w-full overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all delay-200 duration-700 ease-out motion-reduce:transition-none ${
            isVisible
              ? "translate-y-0 scale-100 opacity-100"
              : "translate-y-8 scale-[0.985] opacity-0"
          }`}
        >
          {/* Horizontal scroll for smaller screens */}
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left">
              {/* TABLE HEADER */}
              <thead>
                <tr className="border-b border-slate-200 bg-white">
                  <th className="w-[20%] px-5 py-3.5 text-xs font-semibold leading-5 text-slate-600">
                    Option
                  </th>

                  <th className="w-[22%] px-4 py-3.5 text-xs font-semibold leading-5 text-slate-600">
                    Passengers
                  </th>

                  <th className="w-[25%] px-4 py-3.5 text-xs font-semibold leading-5 text-slate-600">
                    Luggage
                  </th>

                  <th className="w-[33%] px-4 py-3.5 text-xs font-semibold leading-5 text-slate-600">
                    Accessibility
                  </th>
                </tr>
              </thead>

              {/* TABLE BODY */}
              <tbody>
                {capacityOptions.map((item, index) => (
                  <tr
                    key={item.option}
                    className={`group border-b border-slate-200 last:border-b-0 transition-all duration-500 ease-out motion-reduce:transition-none ${
                      isVisible
                        ? "translate-x-0 opacity-100"
                        : "translate-x-6 opacity-0"
                    } hover:bg-slate-50`}
                    style={{
                      transitionDelay: isVisible
                        ? `${400 + index * 100}ms`
                        : "0ms",
                    }}
                  >
                    <td className="px-5 py-3.5 text-sm font-normal leading-5 text-gray-900 transition-transform duration-300 group-hover:translate-x-0.5">
                      {item.option}
                    </td>

                    <td className="px-4 py-3.5 text-sm font-normal leading-5 text-gray-900">
                      {item.passengers}
                    </td>

                    <td className="px-4 py-3.5 text-sm font-normal leading-5 text-gray-900">
                      {item.luggage}
                    </td>

                    <td
                      className={`px-4 py-3.5 text-sm font-normal leading-5 ${
                        item.accessibility === "Not specified"
                          ? "text-slate-600"
                          : "text-gray-900"
                      }`}
                    >
                      {item.accessibility}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* NOTE */}
        <div
          className={`flex items-start gap-2 transition-all delay-[850ms] duration-700 ease-out motion-reduce:transition-none ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
        >
          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-sm bg-orange-500" />

          <p className="text-xs font-normal leading-4 text-slate-600">
            Table values shown are sample product data for design preview.
          </p>
        </div>
      </div>
    </section>
  );
}