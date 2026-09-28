"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const statusCards = [
  {
    badge: "Supported",
    badgeClass: "bg-emerald-50 text-emerald-600 border border-emerald-200/50",
    title: "Fully available",
    description: "Every eligible product can be booked on this route today.",
  },
  {
    badge: "Limited",
    badgeClass: "bg-orange-100 text-yellow-700 border border-amber-200/50",
    title: "Some products only",
    description: "XL and Premium aren't eligible on this route today.",
  },
  {
    badge: "Unsupported",
    badgeClass: "bg-gray-200 text-zinc-500 border border-slate-200",
    title: "Not available here",
    description: "We'll show valid nearby alternatives instead of a dead end.",
  },
  {
    badge: "Degraded",
    badgeClass: "bg-gray-800 text-neutral-300 border border-zinc-700",
    title: "Partial service",
    description: "Some features are temporarily limited while we confirm current data.",
  },
  {
    badge: "Stale check",
    badgeClass: "bg-gray-200 text-zinc-500 border border-slate-200",
    title: "Needs refresh",
    description:
      "Availability shown may be out of date — we'll recheck before booking.",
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
      { threshold: 0.1 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`w-full bg-stone-100 py-10 font-['Space_Grotesk'] transition-all duration-700 ease-out sm:py-12 lg:py-16 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-6 sm:gap-8 px-5 sm:px-8 md:px-10 lg:px-12">
        {/* Main Status Card */}
        <div className="group relative flex flex-col gap-5 rounded-[20px] border border-stone-200 bg-white p-5 shadow-[0_20px_50px_-30px_rgba(12,19,35,0.25)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_25px_55px_-28px_rgba(12,19,35,0.32)] sm:p-7 lg:flex-row lg:items-center lg:justify-between lg:px-10 lg:py-9">
          {/* Left info */}
          <div className="flex min-w-0 items-start gap-4 sm:gap-5">
            {/* Status Icon */}
            <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-green-100 transition-transform duration-300 group-hover:scale-105 sm:size-12">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 12.5 9.2 17.5 20 6.5"
                  stroke="#059669"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Info details */}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <h2 className="text-base font-bold leading-tight text-zinc-900 sm:text-xl">
                  Riverside International (RIV) — To airport
                </h2>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold leading-4 tracking-tight text-emerald-600 border border-emerald-200/50">
                  <span className="size-1.5 rounded-full bg-emerald-600" />
                  Supported
                </span>
              </div>

              <p className="mt-1.5 max-w-[520px] text-xs sm:text-sm leading-5 text-zinc-600 font-['Inter']">
                Standard, Comfort and Accessible are eligible for this route.
                Terminal selection will appear after you enter a pickup address.
              </p>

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
                <span className="text-[11px] font-semibold leading-5 text-zinc-500 sm:text-xs font-['Inter'] tracking-tight">
                  CHECKED 2 MIN AGO
                </span>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-row gap-2.5 sm:w-auto lg:shrink-0">
            <Link
              href="#airport-booking"
              className="rounded-full border border-zinc-900 px-5 py-2.5 sm:px-6 sm:py-3.5 text-xs sm:text-sm font-semibold text-zinc-900 transition-all duration-300 hover:bg-zinc-900 hover:text-white"
            >
              Edit airport
            </Link>
            <Link
              href="#airport-booking"
              className="rounded-full bg-blue-600 px-5 py-2.5 sm:px-6 sm:py-3.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-blue-700"
            >
              Check availability
            </Link>
          </div>
        </div>

        {/* Section Heading for Mobile & Desktop */}
        <div className="flex flex-col gap-1">
          <h2 className="text-xl sm:text-2xl font-semibold leading-tight text-zinc-900">
            Availability, shown honestly
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 font-['Inter'] leading-5">
            Five states cover every route — never a dead end without an
            explanation.
          </p>
        </div>

        {/* Status Cards (Horizontal scroll on mobile, Grid on desktop) */}
        <div className="flex gap-3 overflow-x-auto pb-4 pt-1 -mx-5 px-5 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-5 no-scrollbar">
          {statusCards.map((card, index) => (
            <div
              key={card.title}
              className={`w-56 shrink-0 sm:w-auto rounded-2xl border border-stone-200 bg-white p-4 shadow-sm flex flex-col items-start gap-2.5 justify-between min-h-[130px] transition-all duration-500 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-md ${
                visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
              style={{
                transitionDelay: visible ? `${index * 80}ms` : "0ms",
              }}
            >
              <span
                className={`inline-flex rounded-full px-3 py-1 text-xs font-bold leading-4 tracking-tight ${card.badgeClass}`}
              >
                {card.badge}
              </span>
              <div className="flex flex-col gap-1 w-full">
                <h3 className="text-sm font-bold leading-5 text-zinc-900">
                  {card.title}
                </h3>
                <p className="text-xs leading-4 text-zinc-600 font-['Inter']">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}