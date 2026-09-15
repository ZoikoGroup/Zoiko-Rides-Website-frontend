"use client";

import { useEffect, useRef, useState } from "react";

const statusCards = [
  {
    badge: "Limited",
    badgeClass: "bg-orange-100 text-yellow-700",
    title: "Some products only",
    description: (
      <>
        XL and Premium aren&apos;t eligible on this
        <br className="hidden sm:block" /> route today.
      </>
    ),
  },
  {
    badge: "Unsupported",
    badgeClass: "bg-gray-200 text-zinc-500",
    title: "Not available here",
    description: (
      <>
        We&apos;ll show valid nearby alternatives
        <br className="hidden sm:block" /> instead of a dead end.
      </>
    ),
  },
  {
    badge: "Degraded",
    badgeClass: "bg-gray-800 text-neutral-300",
    title: "Partial service",
    description: (
      <>
        Some features are temporarily limited
        <br className="hidden sm:block" /> while we confirm current data.
      </>
    ),
  },
  {
    badge: "Stale check",
    badgeClass: "bg-gray-200 text-zinc-500",
    title: "Needs refresh",
    description: (
      <>
        Availability shown may be out of date
        <br className="hidden sm:block" /> — we&apos;ll recheck before booking.
      </>
    ),
  },
];

export default function Status() {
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
      className={`w-full bg-stone-100 py-10 font-['Space_Grotesk'] transition-all duration-700 ease-out sm:py-12 lg:py-16 ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-5 px-5 sm:px-8 md:px-10 lg:px-12">

        {/* Main Status */}
        <div className="group relative flex flex-col gap-6 rounded-[20px] border border-stone-200 bg-white px-5 py-6 shadow-[0_20px_50px_-30px_rgba(12,19,35,0.25)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_25px_55px_-28px_rgba(12,19,35,0.32)] sm:px-7 sm:py-8 lg:flex-row lg:items-center lg:justify-between lg:px-10 lg:py-9">

          {/* Left */}
          <div className="flex min-w-0 items-start gap-4 sm:gap-5">

            {/* Status Icon */}
            <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-green-100 transition-transform duration-300 group-hover:scale-105 sm:size-12">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M4 12.5 9.2 17.5 20 6.5"
                  stroke="#059669"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Information */}
            <div className="min-w-0">

              {/* Title + Badge */}
              <div className="flex flex-wrap items-center gap-3">

                <h2 className="text-lg font-bold leading-7 text-zinc-900 sm:text-xl">
                  Riverside International (RIV) — To airport
                </h2>

                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-green-100 px-3.5 py-1.5 text-xs font-bold leading-4 tracking-tight text-emerald-600">
                  <span className="size-1.5 rounded-full bg-emerald-600" />
                  Supported
                </span>

              </div>

              {/* Description */}
              <p className="mt-1.5 max-w-[520px] text-sm leading-5 text-zinc-600">
                Standard, Comfort and Accessible are eligible for this route.
                Terminal selection will appear after you enter a pickup
                address.
              </p>

              {/* Checked */}
              <div className="mt-2 flex items-center gap-1.5">

                <svg
                  width="13"
                  height="14"
                  viewBox="0 0 13 14"
                  fill="none"
                  className="shrink-0 text-zinc-500"
                >
                  <circle
                    cx="6.5"
                    cy="7"
                    r="4"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M6.5 4.5v2.8l1.8 1"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </svg>

                <span className="text-[11px] leading-5 text-zinc-500 sm:text-xs">
                  CHECKED 2 MIN AGO
                </span>

              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex w-full flex-col gap-2.5 sm:flex-row lg:w-auto">

            <button
              type="button"
              className="rounded-full border border-zinc-900 px-6 py-3.5 text-sm font-semibold text-zinc-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-900 hover:text-white sm:text-base"
            >
              Edit airport
            </button>

            <button
              type="button"
              className="rounded-full bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg sm:text-base"
            >
              Check availability
            </button>

          </div>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {statusCards.map((card, index) => (
            <div
              key={card.badge}
              className={`group rounded-[10px] border border-stone-200 bg-white p-4 transition-all duration-500 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-md ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
              style={{
                transitionDelay: visible
                  ? `${index * 100}ms`
                  : "0ms",
              }}
            >
              {/* Badge */}
              <span
                className={`inline-flex rounded-full px-3.5 py-1.5 text-xs font-bold leading-4 tracking-tight transition-transform duration-300 group-hover:scale-105 ${card.badgeClass}`}
              >
                {card.badge}
              </span>

              {/* Title */}
              <h3 className="pt-1.5 text-sm font-bold leading-5 text-zinc-900">
                {card.title}
              </h3>

              {/* Description */}
              <p className="mt-1 text-xs leading-5 text-zinc-600">
                {card.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}