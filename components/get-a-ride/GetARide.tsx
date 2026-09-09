"use client";

import { useEffect, useRef, useState } from "react";

export default function GetARide() {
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
      className="relative overflow-hidden bg-[#101827]"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[#101827]" />

        <div className="absolute inset-0 bg-gradient-to-br from-zinc-900/30 via-zinc-900/5 via-[38%] to-zinc-900/90" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_50%,rgba(30,64,175,0.12),transparent_45%)]" />
      </div>

      {/* Main Content */}
      <div className="relative mx-auto w-full max-w-[1280px] px-5 py-14 sm:px-8 md:px-10 lg:px-12 xl:px-0">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">

          {/* LEFT CONTENT */}
          <div
            className={`flex flex-col items-start transition-all duration-1000 ease-out ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            {/* Label */}
            <p className="text-xs font-semibold leading-5 tracking-tight text-yellow-500">
              RIDE / PLAN A TRIP
            </p>

            {/* Heading */}
            <h2 className="mt-3.5 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[48px] lg:leading-[52px]">
              Get a ride
            </h2>

            {/* Yellow line */}
            <div className="my-5 h-1 w-24 bg-yellow-500" />

            {/* Description */}
            <p className="max-w-[520px] text-base leading-7 text-slate-300 sm:text-lg sm:leading-7">
              Enter your pickup and destination — we&apos;ll check
              <br className="hidden sm:block" />
              live availability, ride options and current pricing for
              <br className="hidden sm:block" />
              your specific trip.
            </p>

            {/* Features */}
            <div
              className={`mt-6 flex flex-wrap gap-x-8 gap-y-5 transition-all delay-150 duration-700 ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0"
              }`}
            >
              <RideFeature
                title="Live"
                description={
                  <>
                    Checked for your trip,
                    <br />
                    not stored
                  </>
                }
              />

              <RideFeature
                title="Upfront"
                description={
                  <>
                    See options before
                    <br />
                    you confirm
                  </>
                }
              />

              <RideFeature
                title="Manual"
                description={
                  <>
                    Location entry
                    <br />
                    always available
                  </>
                }
              />
            </div>
          </div>

          {/* RIGHT BOOKING CARD */}
          <div
            className={`transition-all delay-200 duration-1000 ease-out ${
              visible
                ? "translate-x-0 opacity-100"
                : "translate-x-10 opacity-0"
            }`}
          >
            <RideBookingCard />
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="h-14 bg-gradient-to-r from-indigo-950 via-purple-900 to-orange-500 sm:h-16" />
    </section>
  );
}

/* =====================================================
   RIDE FEATURE
===================================================== */

function RideFeature({
  title,
  description,
}: {
  title: string;
  description: React.ReactNode;
}) {
  return (
    <div className="group cursor-default transition-transform duration-300 hover:-translate-y-1">
      <h3 className="text-xl font-bold leading-8 text-white">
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

function RideBookingCard() {
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");

  const canCheck =
    pickup.trim() !== "" &&
    destination.trim() !== "";

  const handleCheckAvailability = () => {
    if (!canCheck) return;

    console.log({
      pickup,
      destination,
    });
  };

  return (
    <div className="group w-full rounded-[20px] bg-white p-5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_35px_70px_-20px_rgba(0,0,0,0.55)] sm:p-7">

      {/* Pickup */}
      <RideInput
        label="PICKUP"
        placeholder="Enter pickup location"
        value={pickup}
        onChange={setPickup}
        type="pickup"
        helper="Use my location"
      />

      {/* Destination */}
      <RideInput
        label="DESTINATION"
        placeholder="Where to?"
        value={destination}
        onChange={setDestination}
        type="destination"
      />

      {/* Buttons */}
      <div className="mt-4 flex flex-col gap-2.5">

        {/* Check Availability */}
        <button
          type="button"
          disabled={!canCheck}
          onClick={handleCheckAvailability}
          className={`group/button flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold transition-all duration-300 ${
            canCheck
              ? "bg-blue-600 text-white hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg"
              : "cursor-not-allowed bg-blue-600/40 text-white/80"
          }`}
        >
          <span>Check ride availability</span>

          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className={`transition-transform duration-300 ${
              canCheck
                ? "group-hover/button:translate-x-1"
                : ""
            }`}
          >
            <path
              d="M3.3 8h9.4M9 4.7L12.3 8 9 11.3"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* Secondary Buttons */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">

          <button
            type="button"
            className="rounded-full border border-zinc-900 px-6 py-3.5 text-base font-semibold text-zinc-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-900 hover:text-white"
          >
            Schedule a ride
          </button>

          <button
            type="button"
            className="rounded-full border border-zinc-900 px-6 py-3.5 text-base font-semibold text-zinc-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-900 hover:text-white"
          >
            See ride options
          </button>

        </div>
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
          No vehicle, price or pickup time is confirmed until you
          request a ride — this just checks what&apos;s currently
          available.
        </p>

      </div>
    </div>
  );
}

/* =====================================================
   RIDE INPUT
===================================================== */

function RideInput({
  label,
  placeholder,
  value,
  onChange,
  type,
  helper,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  type: "pickup" | "destination";
  helper?: string;
}) {
  return (
    <div className="mb-3.5">

      {/* Input Container */}
      <div className="group/input rounded-[10px] border border-stone-200 px-4 py-3 transition-all duration-300 hover:border-blue-400 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/10">

        {/* Label */}
        <div className="flex h-4 items-center gap-2">

          <LocationIcon type={type} />

          <span className="text-xs font-bold leading-4 tracking-tight text-zinc-500">
            {label}
          </span>

        </div>

        {/* Input */}
        <div className="mt-1">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            autoComplete="off"
            className="w-full bg-transparent text-base leading-6 text-zinc-900 outline-none placeholder:text-gray-400"
          />
        </div>

        {/* Helper */}
        {helper && (
          <button
            type="button"
            className="mt-1 text-xs font-semibold leading-4 text-blue-600 transition-colors duration-300 hover:text-blue-800"
          >
            {helper}
          </button>
        )}
      </div>
    </div>
  );
}

/* =====================================================
   LOCATION ICON
===================================================== */

function LocationIcon({
  type,
}: {
  type: "pickup" | "destination";
}) {
  if (type === "pickup") {
    return (
      <svg
        width="13"
        height="14"
        viewBox="0 0 13 14"
        fill="none"
        className="shrink-0 text-blue-600"
      >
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

  return (
    <svg
      width="13"
      height="14"
      viewBox="0 0 13 14"
      fill="none"
      className="shrink-0 text-blue-600"
    >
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