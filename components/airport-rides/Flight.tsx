"use client";

import { useEffect, useRef, useState } from "react";

export default function Flight() {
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
        threshold: 0.12,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`w-full bg-stone-100 py-14 font-['Space_Grotesk'] transition-all duration-700 ease-out sm:py-16 lg:py-20 ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 md:px-10 lg:px-12">

        {/* Heading */}
        <div className="flex flex-col items-start gap-3.5">
          <p className="text-xs font-semibold leading-5 tracking-tight text-zinc-500">
            FLIGHT DETAILS
          </p>

          <h2 className="text-3xl font-bold leading-10 text-zinc-900 sm:text-4xl">
            Only asked for when it actually helps
          </h2>
        </div>

        {/* Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-10">

          {/* LEFT CARD */}
          <FlightForm visible={visible} />

          {/* RIGHT CARD */}
          <ProviderCard visible={visible} />

        </div>
      </div>
    </section>
  );
}

/* =====================================================
   FLIGHT FORM
===================================================== */

function FlightForm({
  visible,
}: {
  visible: boolean;
}) {
  return (
    <div
      className={`flex min-h-[380px] flex-col rounded-[20px] border border-stone-200 bg-white p-5 shadow-[0_15px_40px_-30px_rgba(12,19,35,0.25)] transition-all duration-700 ease-out hover:-translate-y-1 hover:shadow-[0_22px_45px_-28px_rgba(12,19,35,0.3)] sm:p-7 lg:p-8 ${
        visible
          ? "translate-x-0 opacity-100"
          : "-translate-x-8 opacity-0"
      }`}
    >

      {/* Info Banner */}
      <div className="flex min-h-16 items-start rounded-[10px] bg-emerald-50 px-4 py-3.5 sm:items-center">

        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          className="mt-0.5 shrink-0 text-blue-600 sm:mt-0"
        >
          <circle
            cx="8"
            cy="8"
            r="6.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />

          <path
            d="M8 7v4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          <circle
            cx="8"
            cy="4.5"
            r=".8"
            fill="currentColor"
          />
        </svg>

        <p className="ml-3 text-sm leading-5 text-sky-900">
          Adding your flight can help us evaluate timing and, where enabled,
          trip assurance — it&apos;s never required to book.
        </p>
      </div>

      {/* Inputs */}
      <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">

        <Input
          label="AIRLINE"
          placeholder="e.g. ZK Air"
        />

        <Input
          label="FLIGHT NUMBER"
          placeholder="e.g. ZK 214"
        />

      </div>

      {/* Buttons */}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">

        <button
          type="button"
          className="rounded-full bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg sm:text-base"
        >
          Add flight details
        </button>

        <button
          type="button"
          className="rounded-full border border-zinc-900 px-6 py-3.5 text-sm font-semibold text-zinc-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-900 hover:text-white sm:text-base"
        >
          Continue without flight details
        </button>

      </div>

      {/* Statuses */}
      <div className="mt-5 flex flex-wrap gap-2.5">

        <Status
          text="Match found"
          className="bg-emerald-50 text-blue-600"
        />

        <Status
          text="Multiple matches"
          className="bg-orange-100 text-yellow-700"
        />

        <Status
          text="Invalid number"
          className="bg-gray-200 text-zinc-500"
        />

        <Status
          text="No match"
          className="bg-gray-200 text-zinc-500"
        />

      </div>
    </div>
  );
}

/* =====================================================
   INPUT
===================================================== */

function Input({
  label,
  placeholder,
}: {
  label: string;
  placeholder: string;
}) {
  return (
    <div className="group rounded-[10px] border border-stone-200 px-4 py-3 transition-all duration-300 hover:border-blue-400 hover:shadow-sm">

      <label className="block text-xs font-bold leading-4 tracking-tight text-zinc-500">
        {label}
      </label>

      <input
        type="text"
        placeholder={placeholder}
        className="mt-1 w-full border-0 bg-transparent p-0 text-sm font-normal leading-6 text-zinc-900 outline-none placeholder:text-gray-400 sm:text-base"
      />
    </div>
  );
}

/* =====================================================
   STATUS
===================================================== */

function Status({
  text,
  className,
}: {
  text: string;
  className: string;
}) {
  return (
    <span
      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold leading-4 tracking-tight transition-transform duration-300 hover:scale-105 ${className}`}
    >
      {text}
    </span>
  );
}

/* =====================================================
   PROVIDER CARD
===================================================== */

function ProviderCard({
  visible,
}: {
  visible: boolean;
}) {
  return (
    <div
      className={`relative min-h-[380px] overflow-hidden rounded-[20px] bg-gray-900 transition-all duration-700 ease-out ${
        visible
          ? "translate-x-0 opacity-100"
          : "translate-x-8 opacity-0"
      }`}
    >

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
        style={{
          backgroundImage:
            "url('/images/airport-rides/flight.png')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/10 via-gray-900/30 to-gray-900/95" />

      {/* Bottom Content */}
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">

        <span className="inline-flex rounded-full bg-white/20 px-3.5 py-1.5 text-xs font-bold leading-4 tracking-tight text-white backdrop-blur-sm">
          Provider outage — retry lookup
        </span>

        <p className="mt-2.5 max-w-[520px] text-sm leading-5 text-gray-200">
          When flight lookup is unavailable, you can still continue — we&apos;ll
          show a visible retry option instead of blocking your trip.
        </p>

      </div>
    </div>
  );
}