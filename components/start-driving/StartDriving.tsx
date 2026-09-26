"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function StartDriving() {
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
      className="relative overflow-hidden"
      style={{
        backgroundImage: "url('/images/start-driving/hero.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* =====================================================
          DARK LEFT SHADOW
          Strong on the left and fades completely toward right.
      ===================================================== */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(16,24,39,0.98) 0%, rgba(16,24,39,0.90) 22%, rgba(16,24,39,0.65) 40%, rgba(16,24,39,0.20) 58%, rgba(16,24,39,0) 75%)",
        }}
      />

      {/* =====================================================
          CONTENT
      ===================================================== */}
      <div className="relative z-10 mx-auto flex min-h-[650px] w-full max-w-[1280px] items-center px-5 py-14 sm:px-8 md:px-10 lg:px-12 xl:px-0">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_510px] lg:gap-14">

          {/* LEFT CONTENT */}
          <div
            className={`flex flex-col items-start transition-all duration-1000 ease-out ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            {/* Eyebrow */}
            <p className="mb-4 text-xs font-semibold leading-5 tracking-tight text-yellow-500">
              DRIVE WITH ZOIKO
            </p>

            {/* Heading */}
            <h2 className="max-w-[560px] text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[48px] lg:leading-[52px]">
              Start driving with
              <br className="hidden sm:block" />
              Zoiko Rides.
            </h2>

            {/* Yellow line */}
            <div className="my-5 h-1 w-[84px] bg-yellow-500" />

            {/* Description */}
            <p className="max-w-[520px] text-sm leading-6 text-slate-300 sm:text-base sm:leading-8">
              Check the driver requirements for your area, understand the
              <br className="hidden sm:block" />
              onboarding process, and continue into the approved driver
              <br className="hidden sm:block" />
              experience when you&apos;re ready.
            </p>

            {/* Buttons */}
            <div
              className={`mt-7 flex w-full flex-col gap-3 transition-all delay-150 duration-700 ease-out sm:w-auto sm:flex-row ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0"
              }`}
            >
              <Link
                href="/drive-application"
                className="group inline-flex items-center justify-center rounded-full bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_24px_-8px_rgba(36,93,255,0.4)] transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-[0_18px_30px_-10px_rgba(36,93,255,0.5)] sm:px-8 sm:text-base"
              >
                <span>Start Driving</span>

                <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <Link
                href="/driver-requirements"
                className="inline-flex items-center justify-center rounded-full border border-white/80 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-zinc-900 sm:px-8 sm:text-base"
              >
                Driver Requirements
              </Link>
            </div>

            {/* Benefits */}
            <div
              className={`mt-8 flex flex-col gap-4 transition-all delay-300 duration-700 ease-out ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0"
              }`}
            >
              <Benefit text="Flexible income opportunity" />
              <Benefit text="Simple onboarding process" />
              <Benefit text="Professional support team" />
            </div>
          </div>

          {/* RIGHT CARD */}
          <div
            className={`transition-all delay-200 duration-1000 ease-out ${
              visible
                ? "translate-x-0 opacity-100"
                : "translate-x-10 opacity-0"
            }`}
          >
            <AreaCheckCard />
          </div>
        </div>
      </div>
    </section>
  );
}

/* =====================================================
   BENEFIT
===================================================== */

function Benefit({ text }: { text: string }) {
  return (
    <div className="group flex items-center gap-3 transition-transform duration-300 hover:translate-x-1">
      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-xl bg-blue-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-500">
        <span className="text-xs font-normal leading-4 text-white">
          ✓
        </span>
      </div>

      <span className="text-sm font-normal leading-5 text-white/85">
        {text}
      </span>
    </div>
  );
}

/* =====================================================
   AREA CHECK CARD
===================================================== */

function AreaCheckCard() {
  const router = useRouter();
  const [city, setCity] = useState("");

  const isAvailable = city.trim().length > 0;

  const handleContinue = () => {
    if (!isAvailable) return;

    router.push("/drive-application");
  };

  return (
    <div className="group w-full rounded-[20px] bg-white p-5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_35px_70px_-20px_rgba(0,0,0,0.55)] sm:p-7">

      {/* Header */}
      <div>
        <h3 className="text-xl font-semibold leading-8 text-zinc-900">
          Check Your Area
        </h3>

        <p className="mt-0.5 text-sm leading-5 text-zinc-500">
          Find out if Zoiko is available in your location
        </p>
      </div>

      {/* Search */}
      <div className="mt-6">
        <label
          htmlFor="city-search"
          className="mb-2 block text-xs font-bold leading-4 tracking-tight text-zinc-700"
        >
          Search your city
        </label>

        <div className="group/input flex min-h-[46px] items-center rounded-[10px] border border-stone-200 bg-white px-4 transition-all duration-300 hover:border-blue-400 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/10">
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            className="mr-2.5 shrink-0 text-blue-600 transition-transform duration-300 group-focus-within/input:scale-110"
          >
            <circle
              cx="6"
              cy="6"
              r="3.8"
              stroke="currentColor"
              strokeWidth="1.3"
            />

            <path
              d="M9 9l3 3"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </svg>

          <input
            id="city-search"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Search your city"
            autoComplete="off"
            className="w-full bg-transparent text-sm leading-6 text-zinc-900 outline-none placeholder:text-gray-400"
          />

          {city && (
            <button
              type="button"
              onClick={() => setCity("")}
              aria-label="Clear city"
              className="ml-2 shrink-0 text-zinc-400 transition-colors duration-200 hover:text-zinc-700"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
              >
                <path
                  d="M3.5 3.5l7 7M10.5 3.5l-7 7"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Availability */}
      <div
        className={`mt-4 flex items-center gap-2 rounded-sm border-l-[3px] px-3 py-3 transition-all duration-500 ${
          isAvailable
            ? "translate-y-0 border-blue-600 bg-gray-50 opacity-100"
            : "pointer-events-none translate-y-2 border-transparent bg-gray-50 opacity-0"
        }`}
      >
        <div className="h-2 w-2 rounded-sm bg-emerald-500" />

        <span className="text-xs font-normal leading-5 text-zinc-900">
          Available in your area
        </span>
      </div>

      {/* Benefits */}
      <div className="mt-6 flex flex-col gap-3">
        <AreaBenefit text="Quick application process" />
        <AreaBenefit text="Instant verification" />
        <AreaBenefit text="Drive within 24 hours" />
      </div>

      {/* Continue */}
      <button
        type="button"
        disabled={!isAvailable}
        onClick={handleContinue}
        className={`group/button mt-7 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-center text-sm font-semibold transition-all duration-300 ${
          isAvailable
            ? "bg-blue-600 text-white hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg"
            : "cursor-not-allowed bg-blue-600/40 text-white/80"
        }`}
      >
        <span>Continue</span>

        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          className={`transition-transform duration-300 ${
            isAvailable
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
    </div>
  );
}

/* =====================================================
   AREA BENEFIT
===================================================== */

function AreaBenefit({ text }: { text: string }) {
  return (
    <div className="group flex items-center gap-2 transition-transform duration-300 hover:translate-x-1">
      <div className="flex w-4 shrink-0 justify-start">
        <span className="text-base font-bold leading-6 text-emerald-500">
          ✓
        </span>
      </div>

      <span className="text-sm font-normal leading-5 text-zinc-500">
        {text}
      </span>
    </div>
  );
}