"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function Airport() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [direction, setDirection] = useState<"to" | "from">("to");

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
      { threshold: 0.1 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="airport-booking"
      ref={sectionRef}
      className={`relative overflow-hidden font-['Space_Grotesk'] transition-all duration-1000 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/airport-rides/hero.png"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 lg:bg-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[520px] w-full max-w-[1280px] items-center px-5 py-12 sm:px-8 md:px-10 lg:px-12 xl:px-0">
        <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_590px] lg:gap-12">
          {/* LEFT CONTENT */}
          <div className="flex flex-col items-start">
            <p className="mb-3 text-xs font-semibold leading-5 tracking-tight text-yellow-500 uppercase">
              Airport rides
            </p>

            <h1 className="max-w-[540px] text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-[46px] xl:text-[48px]">
              Airport pickups
              <br />
              and drop-offs,
              <br />
              planned right.
            </h1>

            {/* Yellow line (desktop) */}
            <div className="my-4 sm:my-5 h-1 w-[84px] bg-yellow-500" />

            <p className="max-w-[500px] text-sm font-normal leading-6 text-slate-300 font-['Inter'] sm:text-base">
              Tell us your airport and direction — we&apos;ll confirm
              <br className="hidden sm:block" />
              what&apos;s actually supported before you plan any
              <br className="hidden sm:block" />
              further.
            </p>

            {/* Mobile Feature Pills (< sm) */}
            <div className="mt-4 flex sm:hidden flex-col gap-2 w-full">
              <div className="inline-flex items-center gap-2 rounded-full border border-stone-200/40 bg-white/95 px-3 py-1.5 shadow-sm">
                <span className="size-1.5 rounded-full bg-blue-600" />
                <span className="text-xs font-medium text-slate-700 font-['Inter']">
                  Both directions, where supported
                </span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-stone-200/40 bg-white/95 px-3 py-1.5 shadow-sm">
                <span className="size-1.5 rounded-full bg-blue-600" />
                <span className="text-xs font-medium text-slate-700 font-['Inter']">
                  Availability checked per airport
                </span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-stone-200/40 bg-white/95 px-3 py-1.5 shadow-sm">
                <span className="size-1.5 rounded-full bg-blue-600" />
                <span className="text-xs font-medium text-slate-700 font-['Inter']">
                  Flight details, only if useful
                </span>
              </div>
            </div>

            {/* Desktop Features (sm and above) */}
            <div className="mt-6 hidden sm:flex flex-wrap gap-x-10 gap-y-5 sm:gap-x-12 lg:gap-x-14">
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
          <BookingCard direction={direction} setDirection={setDirection} />
        </div>
      </div>
    </section>
  );
}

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
      <p className="mt-0.5 text-xs font-normal leading-5 text-gray-300 font-['Inter']">
        {description}
      </p>
    </div>
  );
}

function BookingCard({
  direction,
  setDirection,
}: {
  direction: "to" | "from";
  setDirection: (dir: "to" | "from") => void;
}) {
  return (
    <div className="w-full rounded-[20px] bg-white p-4 sm:p-7 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_35px_70px_-20px_rgba(0,0,0,0.55)]">
      {/* Tabs */}
      <div className="mb-4 inline-flex w-full sm:w-auto rounded-full bg-gray-200 p-1">
        <button
          type="button"
          onClick={() => setDirection("to")}
          className={`flex-1 sm:flex-initial rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all duration-300 ${
            direction === "to"
              ? "bg-zinc-900 text-white shadow-sm"
              : "text-zinc-500 hover:text-zinc-900"
          }`}
        >
          To airport
        </button>

        <button
          type="button"
          onClick={() => setDirection("from")}
          className={`flex-1 sm:flex-initial rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all duration-300 ${
            direction === "from"
              ? "bg-zinc-900 text-white shadow-sm"
              : "text-zinc-500 hover:text-zinc-900"
          }`}
        >
          From airport
        </button>
      </div>

      {/* Pickup / Airport */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field
          icon="location"
          label="PICKUP"
          placeholder="Enter pickup location"
          defaultValue=""
        />

        <Field
          icon="airport"
          label="AIRPORT"
          placeholder="Search by airport name or code"
          defaultValue=""
          helper="Manual entry also works — no location permission needed"
        />
      </div>

      {/* Date / Time */}
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Field
          icon="calendar"
          label="DATE"
          defaultValue="Today"
          placeholder="Today"
        />

        <Field
          icon="clock"
          label="TIME"
          defaultValue="Now"
          placeholder="Now"
        />
      </div>

      {/* Buttons */}
      <div className="mt-4 flex flex-col sm:grid sm:grid-cols-2 gap-2.5 sm:gap-3">
        <Link
          href="#ride-options"
          className="group flex items-center justify-center gap-2 rounded-full bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg active:scale-[0.99]"
        >
          <span>Check airport ride options</span>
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
        </Link>

        <Link
          href="/schedule-ride"
          className="flex items-center justify-center rounded-full border border-zinc-900 px-5 py-3.5 text-sm font-semibold text-zinc-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-900 hover:text-white active:scale-[0.99]"
        >
          Schedule a ride
        </Link>
      </div>

      {/* Information */}
      <div className="mt-4 flex items-start gap-2 border-t border-stone-200 pt-3.5">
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
          <circle cx="6.5" cy="4.3" r=".6" fill="currentColor" />
        </svg>

        <p className="text-xs font-normal leading-4 text-zinc-500 font-['Inter']">
          Manual entry also works — no location permission needed. Terminal,
          pickup guidance and flight detail fields only appear once we&apos;ve
          confirmed they apply to your trip.
        </p>
      </div>
    </div>
  );
}

function Field({
  icon,
  label,
  placeholder,
  defaultValue = "",
  helper,
}: {
  icon: "location" | "airport" | "calendar" | "clock";
  label: string;
  placeholder: string;
  defaultValue?: string;
  helper?: string;
}) {
  return (
    <div className="group rounded-[10px] border border-stone-200 px-3.5 py-2.5 transition-all duration-300 hover:border-blue-400 focus-within:border-blue-500">
      <div className="flex items-center gap-1.5">
        <FieldIcon type={icon} />
        <span className="text-[11px] sm:text-xs font-bold leading-4 tracking-tight text-zinc-500 font-['Space_Grotesk']">
          {label}
        </span>
      </div>

      <input
        type="text"
        placeholder={placeholder}
        defaultValue={defaultValue}
        className="mt-0.5 w-full border-0 bg-transparent p-0 text-sm font-medium text-zinc-900 placeholder:text-zinc-400 focus:outline-none font-['Inter']"
      />

      {helper && (
        <p className="mt-1 hidden sm:block text-[11px] font-semibold leading-3 text-blue-600 font-['Inter']">
          {helper}
        </p>
      )}
    </div>
  );
}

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
        <path d="M3 2.5h7v9H3z" stroke="currentColor" strokeWidth="1.3" />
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
      <circle cx="6.5" cy="7" r="5" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M6.5 4v3l2 1.3"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}