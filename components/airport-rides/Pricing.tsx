"use client";

import { useEffect, useRef, useState } from "react";

const priceItems = [
  { label: "Base fare", value: "$24.50" },
  { label: "Airport pickup fee", value: "$6.00" },
  { label: "Tolls (est.)", value: "$4.70" },
  { label: "Booking fee", value: "$3.00" },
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
      { threshold: 0.12 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white py-16 font-['Space_Grotesk'] border-t border-stone-200 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div
          className={`flex max-w-2xl flex-col items-start gap-2 sm:gap-3.5 transition-all duration-700 ease-out ${
            visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold leading-5 tracking-tight text-blue-600 sm:text-zinc-500 uppercase">
            PRICING
          </p>

          <h2 className="max-w-xl text-2xl sm:text-4xl font-bold leading-tight tracking-tight text-zinc-900">
            One total, fully itemized
          </h2>

          <p className="max-w-xl text-xs sm:text-base leading-5 sm:leading-6 text-zinc-600 font-['Inter']">
            Airport, toll and local fees are only shown when your current quote
            actually includes them — nothing here is a fixed, invented surcharge.
          </p>
        </div>

        {/* Pricing Card */}
        <div
          className={`mt-8 sm:mt-12 w-full max-w-xl rounded-2xl bg-gray-900 p-5 sm:p-8 lg:p-[34px] shadow-2xl transition-all duration-700 ease-out ${
            visible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          }`}
          style={{ transitionDelay: "180ms" }}
        >
          {/* Price Header */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-3xl sm:text-5xl font-bold leading-tight tracking-tight text-white">
                $38.20
              </div>
              <p className="mt-1 text-xs sm:text-xs leading-5 text-gray-400 font-['Inter']">
                Standard · Riverside Intl → Downtown
              </p>
            </div>

            <span className="rounded-full bg-orange-500/15 border border-orange-500/30 px-3 py-1 text-xs font-bold leading-4 tracking-tight text-orange-400">
              8:42 left
            </span>
          </div>

          {/* Price Breakdown */}
          <div className="mt-6 sm:mt-8 border-t border-gray-800 pt-3 sm:pt-4">
            {priceItems.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-6 rounded-lg py-2 transition-colors duration-200 hover:bg-white/[0.03]"
              >
                <span className="text-xs sm:text-sm leading-5 text-slate-300 font-['Inter']">
                  {item.label}
                </span>
                <span className="text-xs sm:text-sm font-semibold leading-5 text-white font-['Inter']">
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          {/* Actions & Refresh */}
          <div className="mt-6 flex flex-col gap-3 border-t border-gray-800 pt-4">
            <button
              type="button"
              className="w-full rounded-full bg-white sm:bg-blue-600 px-6 py-3.5 text-center text-sm font-semibold text-zinc-900 sm:text-white transition-all duration-300 hover:bg-stone-100 sm:hover:bg-blue-700 shadow-sm active:scale-[0.99]"
            >
              Continue to booking
            </button>

            <button
              type="button"
              className="text-center text-xs font-semibold leading-5 text-blue-400 sm:text-blue-500 underline sm:no-underline hover:text-blue-300 font-['Inter']"
            >
              Refresh quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}