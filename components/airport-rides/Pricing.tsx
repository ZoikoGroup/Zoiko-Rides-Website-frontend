"use client";

import Link from "next/link";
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
      className="w-full border-t border-stone-200 bg-white py-16 font-['Space_Grotesk'] sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Two Column Layout */}
        <div className="grid w-full grid-cols-1 items-stretch gap-10 lg:grid-cols-2 lg:gap-20 xl:gap-28">

          {/* ================= LEFT COLUMN ================= */}
          <div
            className={`flex h-full max-w-xl flex-col justify-center transition-all duration-700 ease-out ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            {/* Label */}
            <p className="text-xs font-semibold uppercase leading-5 tracking-tight text-blue-600 sm:text-zinc-500">
              PRICING
            </p>

            {/* Heading */}
            <h2 className="mt-2 max-w-xl text-2xl font-bold leading-tight tracking-tight text-zinc-900 sm:mt-3 sm:text-4xl">
              One total, fully itemized
            </h2>

            {/* Description */}
            <p className="mt-2 max-w-xl font-['Inter'] text-xs leading-5 text-zinc-600 sm:mt-3 sm:text-base sm:leading-6">
              Airport, toll and local fees are only shown when your current
              quote actually includes them — nothing here is a fixed,
              invented surcharge.
            </p>
          </div>

          {/* ================= RIGHT COLUMN ================= */}
          <div
            className={`w-full max-w-xl lg:ml-auto ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-12 opacity-0"
            } transition-all duration-700 ease-out`}
            style={{
              transitionDelay: "180ms",
            }}
          >
            {/* Pricing Card */}
            <div className="w-full rounded-2xl bg-gray-900 p-5 shadow-2xl sm:p-8 lg:p-[34px]">

              {/* Price Header */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
                    $38.20
                  </div>

                  <p className="mt-1 font-['Inter'] text-xs leading-5 text-gray-400">
                    Standard · Riverside Intl → Downtown
                  </p>
                </div>

                {/* Quote Timer */}
                <span className="rounded-full border border-orange-500/30 bg-orange-500/15 px-3 py-1 text-xs font-bold leading-4 tracking-tight text-orange-400">
                  8:42 left
                </span>
              </div>

              {/* Price Breakdown */}
              <div className="mt-6 border-t border-gray-800 pt-3 sm:mt-8 sm:pt-4">
                {priceItems.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-6 rounded-lg py-2 transition-colors duration-200 hover:bg-white/[0.03]"
                  >
                    <span className="font-['Inter'] text-xs leading-5 text-slate-300 sm:text-sm">
                      {item.label}
                    </span>

                    <span className="font-['Inter'] text-xs font-semibold leading-5 text-white sm:text-sm">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="mt-6 flex flex-col gap-3 border-t border-gray-800 pt-4">

                {/* Continue Booking */}
                <Link
                  href="/get-a-ride"
                  className="w-full rounded-full bg-white px-6 py-3.5 text-center text-sm font-semibold text-zinc-900 shadow-sm transition-all duration-300 hover:bg-stone-100 active:scale-[0.99] sm:bg-blue-600 sm:text-white sm:hover:bg-blue-700"
                >
                  Continue to booking
                </Link>

                {/* Refresh Quote */}
                <Link
                  href="#airport-booking"
                  className="font-['Inter'] text-center text-xs font-semibold leading-5 text-blue-400 underline transition-colors duration-200 hover:text-blue-300 sm:text-blue-500 sm:no-underline"
                >
                  Refresh quote
                </Link>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}