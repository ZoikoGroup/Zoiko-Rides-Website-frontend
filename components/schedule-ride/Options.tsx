"use client";

import { useEffect, useRef, useState } from "react";

const rideOptions = [
  {
    name: "Standard",
    description: "Everyday ride, fits up to 4 people",
    price: "Current quote",
    seats: "4 seats",
    selected: true,
    icon: "car",
  },
  {
    name: "Comfort",
    description: "Newer vehicles, extra legroom",
    price: "Priced with quote",
    seats: "4 seats",
    selected: false,
    icon: "car",
  },
  {
    name: "XL — varies by area",
    description: "Extra room for groups or luggage",
    price: "Check availability",
    seats: "6 seats",
    selected: false,
    icon: "car",
  },
  {
    name: "Accessible — on request",
    description: "Wheelchair-accessible vehicle, requested in advance",
    price: "Capability matched",
    seats: "Ramp / lift",
    selected: false,
    icon: "accessible",
  },
];

export default function Options() {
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
      { threshold: 0.12 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full border-b border-stone-200 bg-stone-100 font-['Space_Grotesk']"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24 xl:px-36">
        {/* Header */}
        <div
          className={`max-w-[640px] transition-all duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold uppercase tracking-tight text-blue-600">
            QUOTE &amp; RIDE OPTIONS
          </p>

          <h2 className="mt-3 text-3xl font-bold leading-10 text-neutral-900 sm:text-4xl">
            Compare eligible options
          </h2>

          <p className="mt-2 text-base font-normal leading-6 text-gray-600">
            Prices reflect your current quote only. If a quote expires, we
            keep your trip and time and refresh options before you book.
          </p>
        </div>

        {/* Main content */}
        <div
          className={`mt-11 grid gap-6 transition-all duration-1000 ease-out lg:grid-cols-[minmax(0,1fr)_400px] ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
        >
          {/* Ride options */}
          <div className="flex flex-col gap-3">
            {rideOptions.map((option, index) => (
              <div
                key={option.name}
                className={`group flex flex-col gap-4 rounded-2xl border p-4 transition-all duration-300 sm:flex-row sm:items-center ${
                  option.selected
                    ? "border-blue-600 bg-slate-50 shadow-sm"
                    : "border-stone-200 bg-transparent hover:border-stone-300 hover:bg-white hover:shadow-sm"
                }`}
                style={{
                  transitionDelay: visible
                    ? `${index * 100}ms`
                    : "0ms",
                }}
              >
                {/* Radio */}
                <div
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                    option.selected
                      ? "border-blue-600"
                      : "border-stone-200 group-hover:border-blue-300"
                  }`}
                >
                  {option.selected && (
                    <div className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                  )}
                </div>

                {/* Icon */}
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-stone-100 transition-transform duration-300 group-hover:-translate-y-0.5">
                  {option.icon === "accessible" ? (
                    <AccessibleIcon />
                  ) : (
                    <CarIcon />
                  )}
                </div>

                {/* Name + description */}
                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-bold leading-5 text-neutral-900">
                    {option.name}
                  </h3>

                  <p className="mt-1 text-xs font-normal leading-5 text-gray-600">
                    {option.description}
                  </p>
                </div>

                {/* Price + seats */}
                <div className="shrink-0 sm:min-w-[150px] sm:text-right">
                  <p className="text-base font-bold leading-6 text-neutral-900">
                    {option.price}
                  </p>

                  <p className="text-xs font-normal leading-4 text-zinc-400">
                    {option.seats}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Quote card */}
          <div className="rounded-2xl border border-stone-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
            <h3 className="text-base font-bold leading-5 text-neutral-900">
              Your quote
            </h3>

            <div className="mt-1 flex items-center gap-1.5 pb-4">
              <span className="h-1.5 w-1.5 rounded-sm bg-blue-600" />

              <span className="text-xs font-semibold leading-5 text-blue-600">
                Current — refreshed just now
              </span>
            </div>

            {/* Quote rows */}
            <div className="divide-y divide-stone-200">
              <QuoteRow label="Base fare" />
              <QuoteRow label="Scheduled pickup adjustment" />
              <QuoteRow label="Taxes & fees" />
            </div>

            {/* Total */}
            <div className="flex items-start justify-between gap-4 py-4">
              <span className="text-base font-bold leading-6 text-gray-600">
                Total shown at booking
              </span>

              <Skeleton width="64px" />
            </div>

            {/* Expiry notice */}
            <div className="flex gap-2 rounded-[10px] bg-yellow-50 px-3 py-2.5">
              <InfoIcon />

              <p className="text-xs font-normal leading-5 text-yellow-700">
                This quote is time-limited. If it expires before you confirm,
                we&apos;ll refresh it automatically — no duplicate charge or
                booking.
              </p>
            </div>

            {/* CTA */}
            <button
              type="button"
              className="mt-5 w-full rounded-full bg-blue-600 px-6 py-3.5 text-base font-semibold leading-6 text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg active:translate-y-0"
            >
              Continue to review
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Icons ---------------- */

function CarIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 16.5V11.8C4 11.25 4.18 10.71 4.51 10.27L6.2 8.03C6.58 7.53 7.18 7.24 7.81 7.24H16.19C16.82 7.24 17.42 7.53 17.8 8.03L19.49 10.27C19.82 10.71 20 11.25 20 11.8V16.5"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M4 12H20"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M7 16.5H7.01M17 16.5H17.01"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function AccessibleIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="5.5"
        r="2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M8 10H15"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M12 8V14"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M12 14C9.24 14 7 16.24 7 19"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M12 14C14.76 14 17 16.24 17 19"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function InfoIcon() {
  return (
    <div className="mt-1 flex h-3.5 w-3.5 shrink-0 items-center justify-center">
      <div className="flex h-2.5 w-2.5 items-center justify-center rounded-full border border-yellow-700">
        <span className="h-1 w-0.5 bg-yellow-700" />
      </div>
    </div>
  );
}

/* ---------------- Quote helpers ---------------- */

function Skeleton({ width }: { width: string }) {
  return (
    <div
      className="h-3.5 shrink-0 rounded-md bg-gradient-to-r from-stone-200 via-stone-100 to-stone-200"
      style={{ width }}
    />
  );
}

function QuoteRow({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5">
      <span className="text-sm font-normal leading-5 text-gray-600">
        {label}
      </span>

      <Skeleton width="56px" />
    </div>
  );
}