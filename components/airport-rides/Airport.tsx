"use client";

import { useEffect, useRef, useState } from "react";

export default function Airport() {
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
      className={`relative overflow-hidden transition-all duration-1000 ease-out ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-10 opacity-0"
      }`}
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/airport-rides/airport-bg.jpg')",
          }}
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-[#101827]/90" />
      </div>

      {/* Content */}
      <div className="relative mx-auto flex min-h-[520px] w-full max-w-[1280px] items-center px-5 py-12 sm:px-8 md:px-10 lg:px-12 xl:px-0">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_590px] lg:gap-12">

          {/* LEFT CONTENT */}
          <div className="flex flex-col items-start">

            <p className="mb-4 text-xs font-semibold leading-5 tracking-tight text-yellow-500">
              AIRPORT RIDES
            </p>

            <h1 className="max-w-[540px] text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[46px] xl:text-[48px]">
              Airport pickups
              <br />
              and drop-offs,
              <br />
              planned right.
            </h1>

            {/* Yellow line */}
            <div className="my-5 h-1 w-[84px] bg-yellow-500" />

            <p className="max-w-[500px] text-sm leading-6 text-slate-300 sm:text-base">
              Tell us your airport and direction — we&apos;ll confirm
              <br className="hidden sm:block" />
              what&apos;s actually supported before you plan any
              <br className="hidden sm:block" />
              further.
            </p>

            {/* Features */}
            <div className="mt-6 flex flex-wrap gap-x-10 gap-y-5 sm:gap-x-12 lg:gap-x-14">

              <Feature
                title="To / From"
                description={
                  <>
                    Both directions, where
                    <br />
                    supported
                  </>
                }
              />

              <Feature
                title="Live"
                description={
                  <>
                    Availability checked
                    <br />
                    per airport
                  </>
                }
              />

              <Feature
                title="Optional"
                description={
                  <>
                    Flight details, only
                    <br />
                    if useful
                  </>
                }
              />

            </div>
          </div>

          {/* RIGHT BOOKING CARD */}
          <BookingCard />

        </div>
      </div>

      {/* Bottom gradient */}
      <div className="relative h-14 bg-gradient-to-r from-indigo-950 via-purple-900 to-orange-500 sm:h-16" />
    </section>
  );
}

/* =====================================================
   FEATURE
===================================================== */

function Feature({
  title,
  description,
}: {
  title: string;
  description: React.ReactNode;
}) {
  return (
    <div className="group cursor-default transition-transform duration-300 hover:-translate-y-1">
      <h3 className="text-lg font-bold leading-7 text-white sm:text-xl">
        {title}
      </h3>

      <p className="mt-0.5 text-xs leading-5 text-gray-400">
        {description}
      </p>
    </div>
  );
}

/* =====================================================
   BOOKING CARD
===================================================== */

function BookingCard() {
  return (
    <div className="w-full rounded-[20px] bg-white p-5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_35px_70px_-20px_rgba(0,0,0,0.55)] sm:p-7">

      {/* Tabs */}
      <div className="mb-4 inline-flex rounded-full bg-gray-200 p-1">
        <button
          type="button"
          className="rounded-full bg-zinc-900 px-5 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-black"
        >
          To airport
        </button>

        <button
          type="button"
          className="rounded-full px-5 py-2 text-sm font-semibold text-zinc-500 transition-all duration-300 hover:text-zinc-900"
        >
          From airport
        </button>
      </div>

      {/* Pickup / Airport */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">

        <Field
          icon="location"
          label="PICKUP"
          text="Enter pickup location"
          tall
        />

        <Field
          icon="airport"
          label="AIRPORT"
          text="Search by airport name or code"
          helper={
            <>
              Manual entry also works — no location
              <br />
              permission needed
            </>
          }
        />

      </div>

      {/* Date / Time */}
      <div className="mt-3.5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">

        <Field
          icon="calendar"
          label="DATE"
          text="Today"
        />

        <Field
          icon="clock"
          label="TIME"
          text="Now"
        />

      </div>

      {/* Buttons */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">

        <button
          type="button"
          className="group flex items-center justify-center gap-2 rounded-full bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg sm:text-base"
        >
          Check airport ride options

          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className="transition-transform duration-300 group-hover:translate-x-1"
          >
            <path
              d="M3.3 8h9.4M9 4.7 12.3 8 9 11.3"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <button
          type="button"
          className="flex items-center justify-center rounded-full border border-zinc-900 px-5 py-3.5 text-sm font-semibold text-zinc-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-900 hover:text-white sm:text-base"
        >
          Schedule a ride
        </button>

      </div>

      {/* Information */}
      <div className="mt-4 flex items-start gap-2 border-t border-stone-200 pt-4">

        <svg
          width="13"
          height="14"
          viewBox="0 0 13 14"
          fill="none"
          className="mt-0.5 shrink-0 text-zinc-500"
        >
          <circle
            cx="6.5"
            cy="7"
            r="5"
            stroke="currentColor"
            strokeWidth="1"
          />

          <path
            d="M6.5 6.2v3"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
          />

          <circle
            cx="6.5"
            cy="4.3"
            r=".6"
            fill="currentColor"
          />
        </svg>

        <p className="text-xs leading-5 text-zinc-500">
          Terminal, pickup guidance and flight-detail fields only appear once
          we&apos;ve confirmed they apply to your trip.
        </p>

      </div>
    </div>
  );
}

/* =====================================================
   FIELD
===================================================== */

function Field({
  icon,
  label,
  text,
  helper,
  tall = false,
}: {
  icon: "location" | "airport" | "calendar" | "clock";
  label: string;
  text: string;
  helper?: React.ReactNode;
  tall?: boolean;
}) {
  return (
    <div
      className={`group rounded-[10px] border border-stone-200 px-4 transition-all duration-300 hover:border-blue-400 hover:shadow-sm ${
        tall ? "pb-12 pt-3" : "py-3"
      }`}
    >
      <div className="flex h-4 items-center gap-2">
        <FieldIcon type={icon} />

        <span className="text-xs font-bold leading-4 tracking-tight text-zinc-500">
          {label}
        </span>
      </div>

      <p
        className={`mt-1 text-sm leading-6 sm:text-base ${
          label === "AIRPORT"
            ? "font-medium text-zinc-900"
            : "font-normal text-gray-400"
        }`}
      >
        {text}
      </p>

      {helper && (
        <p className="mt-0.5 text-xs font-semibold leading-4 text-blue-600">
          {helper}
        </p>
      )}
    </div>
  );
}

/* =====================================================
   FIELD ICON
===================================================== */

function FieldIcon({
  type,
}: {
  type: "location" | "airport" | "calendar" | "clock";
}) {
  const common = {
    width: 13,
    height: 14,
    viewBox: "0 0 13 14",
    fill: "none",
    className: "shrink-0 text-blue-600",
  };

  if (type === "location") {
    return (
      <svg {...common}>
        <path
          d="M6.5 12.2S10.2 8.8 10.2 5.7a3.7 3.7 0 1 0-7.4 0c0 3.1 3.7 6.5 3.7 6.5Z"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <circle
          cx="6.5"
          cy="5.7"
          r="1.3"
          stroke="currentColor"
          strokeWidth="1.3"
        />
      </svg>
    );
  }

  if (type === "airport") {
    return (
      <svg {...common}>
        <path
          d="M3 2.5h7v9H3z"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <path
          d="M5 5h3M5 7h3"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === "calendar") {
    return (
      <svg {...common}>
        <rect
          x="1.7"
          y="2.4"
          width="9.6"
          height="9"
          rx="1"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M4 1.5v2M9 1.5v2M2 5h9"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <circle
        cx="6.5"
        cy="7"
        r="5"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M6.5 4v3l2 1.3"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}