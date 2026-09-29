"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function Schedule() {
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
      id="schedule-ride"
      ref={sectionRef}
      className={`relative overflow-hidden font-['Space_Grotesk'] transition-all duration-1000 ease-out ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-10 opacity-0"
      }`}
    >
      {/* ===== DESKTOP (unchanged) ===== */}
      <div className="hidden px-5 py-16 sm:px-8 md:px-10 lg:block lg:px-12 lg:py-20 xl:px-0">
        {/* BACKGROUND IMAGE */}
        <div className="absolute inset-0 -z-0">
          <img
            src="/images/schedule-ride/hero.png"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>

        {/* CONTENT */}
        <div className="relative z-10 mx-auto w-full max-w-[1280px]">
          <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_590px] lg:gap-12">

            {/* LEFT CONTENT */}
            <div className="flex flex-col items-start">

              {/* LABEL */}
              <p className="text-xs font-semibold uppercase tracking-tight text-indigo-400">
                RIDE · SCHEDULE A RIDE
              </p>

              {/* HEADING */}
              <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
                Schedule a ride.
              </h1>

              {/* YELLOW LINE */}
              <div className="my-5 h-1 w-[84px] bg-yellow-500 transition-all duration-500 hover:w-24" />

              {/* DESCRIPTION */}
              <p className="max-w-[500px] text-base leading-6 text-neutral-300 sm:text-lg">
                Plan a pickup for later today or a future date. Enter your trip
                and we&apos;ll show you eligible ride options and pickup times
                once your route is known.
              </p>

              {/* ACTIONS */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">

                {/* PRIMARY */}
                <Link href="#meaning" className="w-full sm:w-auto">
                <button
                  type="button"
                  className="rounded-full bg-blue-600 px-6 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-lg"
                >
                  Check scheduled ride options
                </button>
                </Link>

                {/* SECONDARY */}
                <Link
                  href="/get-a-ride"
                  className="rounded-full border border-white/50 px-6 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-[#101827]"
                >
                  Get a ride
                </Link>
              </div>

              {/* INFO */}
              <div className="mt-6 flex max-w-[500px] items-start gap-2.5">
                <div className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <circle
                      cx="8"
                      cy="8"
                      r="6"
                      stroke="currentColor"
                      strokeWidth="1"
                      className="text-gray-400"
                    />

                    <path
                      d="M8 7v4"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeLinecap="round"
                      className="text-gray-400"
                    />

                    <circle
                      cx="8"
                      cy="5"
                      r=".7"
                      fill="currentColor"
                      className="text-gray-400"
                    />
                  </svg>
                </div>

                <p className="text-sm leading-5 text-gray-400">
                  Available scheduling windows depend on your pickup,
                  destination and current market rules — shown after you enter
                  your trip.
                </p>
              </div>
            </div>

            {/* RIGHT CARD */}
            <ScheduleCard />
          </div>
        </div>
      </div>

      {/* ===== MOBILE (Figma mobile frame, node 1911:1235 + 1911:1252) ===== */}
      <div className="lg:hidden">
        <div className="bg-[#12131c] px-5 pt-[27px] pb-[160px]">
          <p className="font-['Inter'] text-[11px] font-bold tracking-[0.88px] text-[#7c9cff]">
            RIDE · SCHEDULE A RIDE
          </p>

          <h1 className="mt-2 font-['Space_Grotesk'] text-[28px] leading-[32.2px] font-bold text-white">
            Schedule a ride
          </h1>

          <div className="mt-2 h-[3px] w-11 rounded-sm bg-[#7c9cff]" />

          <p className="mt-1.5 font-['Inter'] text-[13px] leading-[20.15px] text-[#a7a9b8]">
            Plan a pickup for later today or a future date. Enter your trip and
            we&apos;ll show you eligible ride options and pickup times once your
            route is known.
          </p>

          <div className="mt-3 flex items-start gap-2">
            <img
              src="/images/schedule-ride/mobile-info-icon.svg"
              alt=""
              className="mt-0.5 size-3.5 shrink-0"
            />
            <p className="font-['Inter'] text-[11.5px] leading-[17.83px] text-[#8a8d99]">
              Available scheduling windows depend on your pickup, destination
              and current market rules — shown after you enter your trip.
            </p>
          </div>
        </div>

        <div className="-mt-[110px] px-5 pb-40">
        <div className="rounded-[18px] border border-[rgba(18,19,28,0.1)] bg-white p-[18px] shadow-[0px_20px_44px_-16px_rgba(18,19,28,0.32)]">
          <h2 className="font-['Space_Grotesk'] text-[15px] font-bold text-[#1a1b24]">
            Plan your trip
          </h2>
          <p className="mt-0.5 font-['Inter'] text-[11.5px] leading-[17.83px] text-[#565a66]">
            Manual entry is always available.
          </p>

          <div className="mt-3.5 rounded-xl border border-[rgba(18,19,28,0.1)] px-3.5 pt-3 pb-[21px]">
            <div className="flex items-center gap-1.5">
              <img
                src="/images/schedule-ride/mobile-pickup-pin.svg"
                alt=""
                className="size-3.5"
              />
              <span className="font-['Inter'] text-[11px] font-bold tracking-[0.55px] text-[#565a66]">
                PICKUP
              </span>
            </div>
            <p className="mt-1 font-['Inter'] text-[15px] text-[#9a9ca6]">
              Enter pickup location
            </p>
            <button
              type="button"
              className="mt-1 font-['Inter'] text-[12.5px] font-semibold text-[#2457ff]"
            >
              Use my location
            </button>
          </div>

          <div className="mt-2.5 rounded-xl border border-[rgba(18,19,28,0.1)] px-3.5 py-3">
            <div className="flex items-center gap-1.5">
              <img
                src="/images/schedule-ride/mobile-destination-pin.svg"
                alt=""
                className="size-3.5"
              />
              <span className="font-['Inter'] text-[11px] font-bold tracking-[0.55px] text-[#565a66]">
                DESTINATION
              </span>
            </div>
            <p className="mt-1 font-['Inter'] text-[15px] text-[#9a9ca6]">
              Where to?
            </p>
          </div>

          <div className="mt-2.5 grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-dashed border-[rgba(18,19,28,0.1)] bg-[#fafaf8] px-3.5 py-3">
              <div className="flex items-center gap-1.5">
                <img
                  src="/images/schedule-ride/mobile-calendar-icon.svg"
                  alt=""
                  className="size-[13px]"
                />
                <span className="font-['Inter'] text-[11px] font-bold tracking-[0.55px] text-[#565a66]">
                  DATE
                </span>
              </div>
              <p className="mt-1 font-['Inter'] text-[15px] text-[#9a9ca6]">
                Add trip first
              </p>
            </div>
            <div className="rounded-xl border border-dashed border-[rgba(18,19,28,0.1)] bg-[#fafaf8] px-3.5 py-3">
              <div className="flex items-center gap-1.5">
                <img
                  src="/images/schedule-ride/mobile-clock-icon.svg"
                  alt=""
                  className="size-[13px]"
                />
                <span className="font-['Inter'] text-[11px] font-bold tracking-[0.55px] text-[#565a66]">
                  TIME
                </span>
              </div>
              <p className="mt-1 font-['Inter'] text-[15px] text-[#9a9ca6]">
                Add trip first
              </p>
            </div>
          </div>

          <p className="mt-3 font-['Inter'] text-[11.5px] leading-[17.83px] text-[#8a8d99]">
            Date and time open once your pickup and destination are
            recognized.
          </p>

          <button
            type="button"
            className="mt-1 w-full rounded-full bg-[#2457ff] p-[15px] text-center font-['Inter'] text-[15px] font-bold text-white"
          >
            Check scheduled ride options
          </button>

          <Link
            href="/get-a-ride"
            className="mt-3 block text-center font-['Inter'] text-[12.5px] font-semibold text-[#2457ff] hover:underline"
          >
            Need a ride right now? Get a ride instead
          </Link>
        </div>
        </div>
      </div>
    </section>
  );
}

/* =====================================================
   SCHEDULE CARD
===================================================== */

function ScheduleCard() {
  return (
    <div className="w-full rounded-[20px] bg-white p-5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_35px_70px_-20px_rgba(0,0,0,0.5)] sm:p-7">

      {/* HEADER */}
      <div>
        <h2 className="text-base font-bold leading-6 text-neutral-900">
          Plan your trip
        </h2>

        <p className="mt-1 text-xs leading-5 text-gray-600">
          Manual entry is always available.
        </p>
      </div>

      {/* PICKUP */}
      <div className="mt-5">
        <label className="mb-1.5 block text-xs font-semibold leading-5 text-gray-600">
          Pickup
        </label>

        <InputField
          icon="location"
          placeholder="Enter pickup location"
        />

        <button
          type="button"
          className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-blue-600 transition-colors hover:text-blue-800"
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 13 13"
            fill="none"
          >
            <circle
              cx="6.5"
              cy="6.5"
              r="5"
              stroke="currentColor"
              strokeWidth="1"
            />

            <circle
              cx="6.5"
              cy="6.5"
              r="1.5"
              stroke="currentColor"
              strokeWidth="1"
            />
          </svg>

          Use my location
        </button>
      </div>

      {/* DESTINATION */}
      <div className="mt-5">
        <label className="mb-1.5 block text-xs font-semibold leading-5 text-gray-600">
          Destination
        </label>

        <InputField
          icon="destination"
          placeholder="Where to?"
        />
      </div>

      {/* DATE + TIME */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">

        {/* DATE */}
        <div>
          <label className="mb-1.5 block text-xs font-semibold leading-5 text-gray-600">
            Pickup date
          </label>

          <InputField
            icon="calendar"
            placeholder="Add trip first"
            disabled
          />
        </div>

        {/* TIME */}
        <div>
          <label className="mb-1.5 block text-xs font-semibold leading-5 text-gray-600">
            Pickup time
          </label>

          <InputField
            icon="clock"
            placeholder="Add trip first"
            disabled
          />
        </div>

      </div>

      {/* NOTICE */}
      <div className="mt-4 flex items-start gap-2 rounded-[10px] bg-yellow-50 px-3 py-2.5">

        <svg
          width="14"
          height="16"
          viewBox="0 0 14 16"
          fill="none"
          className="mt-0.5 shrink-0"
        >
          <circle
            cx="7"
            cy="8"
            r="5"
            stroke="currentColor"
            strokeWidth="1"
            className="text-yellow-700"
          />

          <path
            d="M7 7v3"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            className="text-yellow-700"
          />

          <circle
            cx="7"
            cy="5"
            r=".6"
            fill="currentColor"
            className="text-yellow-700"
          />
        </svg>

        <p className="text-xs leading-5 text-yellow-700">
          Date and time open once your pickup and destination are recognized.
        </p>
      </div>

      {/* MAIN BUTTON */}
      <button
        type="button"
        className="mt-4 w-full rounded-full bg-blue-600 px-6 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg"
      >
        Check scheduled ride options
      </button>

      {/* FOOTER */}
      <div className="mt-4 text-center text-xs leading-5">
        <span className="text-gray-600">
          Need a ride right now?{" "}
        </span>

        <Link
          href="/get-a-ride"
          className="font-semibold text-blue-600 transition-colors hover:text-blue-800"
        >
          Get a ride instead
        </Link>
      </div>
    </div>
  );
}

/* =====================================================
   INPUT FIELD
===================================================== */

function InputField({
  icon,
  placeholder,
  disabled = false,
}: {
  icon: "location" | "destination" | "calendar" | "clock";
  placeholder: string;
  disabled?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-2.5 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-3 transition-all duration-300 ${
        disabled
          ? "cursor-not-allowed opacity-60"
          : "hover:border-blue-400 hover:bg-white hover:shadow-sm"
      }`}
    >
      <FieldIcon type={icon} />

      <span
        className={`flex-1 truncate text-sm ${
          disabled
            ? "text-neutral-900"
            : "text-neutral-500"
        }`}
      >
        {placeholder}
      </span>
    </div>
  );
}

/* =====================================================
   ICONS
===================================================== */

function FieldIcon({
  type,
}: {
  type: "location" | "destination" | "calendar" | "clock";
}) {
  const common = {
    width: 16,
    height: 16,
    viewBox: "0 0 16 16",
    fill: "none",
    className: "shrink-0 text-gray-600",
  };

  if (type === "location") {
    return (
      <svg {...common}>
        <path
          d="M8 14s4-3.7 4-7A4 4 0 1 0 4 7c0 3.3 4 7 4 7Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />

        <circle
          cx="8"
          cy="7"
          r="1.5"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>
    );
  }

  if (type === "destination") {
    return (
      <svg {...common}>
        <path
          d="M8 14s4-3.7 4-7A4 4 0 1 0 4 7c0 3.3 4 7 4 7Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />

        <circle
          cx="8"
          cy="7"
          r="1.4"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>
    );
  }

  if (type === "calendar") {
    return (
      <svg {...common}>
        <rect
          x="2"
          y="3"
          width="12"
          height="11"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.2"
        />

        <path
          d="M5 2v3M11 2v3M2 6h12"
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
        cx="8"
        cy="8"
        r="6"
        stroke="currentColor"
        strokeWidth="1.2"
      />

      <path
        d="M8 4.5V8l2.2 1.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}