"use client";

import { useEffect, useRef, useState } from "react";

const priceItems = [
  {
    label: "Base fare",
    value: "$24.50",
  },
  {
    label: "Airport pickup fee",
    value: "$6.00",
  },
  {
    label: "Tolls (est.)",
    value: "$4.70",
  },
  {
    label: "Booking fee",
    value: "$3.00",
  },
];

export default function Pricing() {
  const sectionRef = useRef<HTMLElement | null>(null);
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
        threshold: 0.12,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white py-16 font-['Space_Grotesk'] sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div
          className={`
            flex max-w-2xl flex-col items-start gap-3.5
            transition-all duration-700 ease-out
            ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }
          `}
        >
          <p className="text-xs font-semibold leading-5 tracking-tight text-zinc-500">
            PRICING
          </p>

          <h2 className="max-w-xl text-3xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-4xl">
            One total, fully itemized
          </h2>

          <p className="max-w-xl text-sm leading-6 text-zinc-600 sm:text-base">
            Airport, toll and local fees are only shown when your
            current quote actually includes them — nothing here is a
            fixed, invented surcharge.
          </p>
        </div>

        {/* Pricing Card */}
        <div
          className={`
            mt-10 w-full overflow-hidden rounded-2xl bg-gray-900
            transition-all duration-700 ease-out
            sm:mt-12
            ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-12 opacity-0"
            }
          `}
          style={{
            transitionDelay: "180ms",
          }}
        >
          <div className="p-6 sm:p-8 lg:p-[34px]">
            {/* Price Header */}
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
                  $38.20
                </div>

                <p className="mt-1 text-xs leading-5 text-gray-400">
                  Standard · Riverside Intl → Downtown
                </p>
              </div>

              <span className="w-fit rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold leading-4 tracking-tight text-white">
                Current quote
              </span>
            </div>

            {/* Price Breakdown */}
            <div className="mt-8 border-t border-gray-800 pt-4 sm:mt-10">
              {priceItems.map((item) => (
                <div
                  key={item.label}
                  className="
                    flex
                    items-center
                    justify-between
                    gap-6
                    rounded-lg
                    py-2
                    transition-colors
                    duration-200
                    hover:bg-white/[0.03]
                  "
                >
                  <span className="text-sm leading-5 text-slate-300">
                    {item.label}
                  </span>

                  <span className="text-sm font-semibold leading-5 text-white">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Quote Refresh */}
            <div className="mt-6 flex flex-col gap-3 border-t border-gray-800 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-xs leading-5 text-gray-400">
                Quote valid for 8:42
              </span>

              <button
                type="button"
                className="
                  w-fit
                  text-xs
                  font-semibold
                  leading-5
                  text-blue-600
                  transition-all
                  duration-300
                  hover:translate-x-1
                  hover:text-blue-500
                "
              >
                Refresh quote
              </button>
            </div>

            {/* Continue Button */}
            <button
              type="button"
              className="
                mt-6
                w-full
                rounded-full
                bg-blue-600
                px-6
                py-3.5
                text-center
                text-sm
                font-semibold
                text-white
                transition-all
                duration-300
                hover:-translate-y-0.5
                hover:bg-blue-700
                hover:shadow-lg
                hover:shadow-blue-600/20
                active:translate-y-0
                active:scale-[0.99]
              "
            >
              Continue to booking
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}