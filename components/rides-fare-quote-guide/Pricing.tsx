"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function Pricing() {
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
      className={`relative overflow-hidden bg-[#101827] px-5 py-16 font-['Space_Grotesk'] transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-20 xl:px-0 ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-10 opacity-0"
      }`}
    >
      {/* BACKGROUND IMAGE */}
      <img
        src="/images/rides-fare-quote-guide/hero.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
      />

      {/* BACKGROUND TINT */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-[#101827]/15"
        aria-hidden="true"
      />

      {/* CONTENT */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px]">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">

          {/* LEFT CONTENT */}
          <div className="flex flex-col items-start">

            <p className="text-xs font-semibold leading-5 tracking-tight text-indigo-300">
              RIDE PRICING
            </p>

            <h2 className="mt-2 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              Understand your ride
              <br className="hidden sm:block" />
              quote before you book.
            </h2>

            <div className="my-5 h-1 w-24 bg-indigo-400 transition-all duration-500 hover:w-28" />

            <p className="max-w-[540px] text-base leading-7 text-slate-300">
              A quote is a proposed price for your specific trip — built from
              factors that may apply, valid for a short window, and separate
              from any adjustment that can happen after your trip ends.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">

              <Link
                href="/get-a-ride"
                className="rounded-full bg-blue-600 px-5 py-2.5 text-base font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-lg"
              >
                Get a ride
              </Link>

              <Link
                href="/rider-support"
                className="rounded-full border border-white/40 px-5 py-2.5 text-base font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-[#101827]"
              >
                Rider support →
              </Link>

            </div>
          </div>

          {/* RIGHT QUOTE CARD */}
          <QuoteCard />

        </div>
      </div>
    </section>
  );
}

/* =====================================================
   QUOTE CARD
===================================================== */

function QuoteCard() {
  const rows = [
    {
      label: "Base & distance/time",
      value: "may apply",
    },
    {
      label: "Selected product",
      value: "may apply",
    },
    {
      label: "Airport / toll / local fees",
      value: "when applicable",
    },
    {
      label: "Demand adjustment",
      value: "market-dependent",
    },
    {
      label: "Promotions & tax",
      value: "when applicable",
    },
  ];

  return (
    <div className="group w-full rounded-2xl bg-white p-5 shadow-[0_24px_60px_rgba(0,0,0,0.35)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_70px_rgba(0,0,0,0.4)] sm:p-7">

      {/* BADGE */}
      <div className="inline-flex rounded-full bg-gray-100 px-2.5 py-1">
        <span className="text-xs font-bold leading-4 text-blue-600">
          Sample quote anatomy
        </span>
      </div>

      {/* PRICE */}
      <div className="mt-2">
        <p className="text-4xl font-bold leading-[52px] tracking-wide text-gray-300 sm:text-5xl">
          $ — . — —
        </p>

        <p className="mt-1 text-xs leading-5 text-slate-500">
          Passenger total · currency set by trip location · expires after a
          short window
        </p>
      </div>

      {/* BREAKDOWN */}
      <div className="mt-5">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between gap-4 border-t border-gray-200 py-3 transition-colors duration-300 hover:bg-gray-50"
          >
            <span className="text-sm leading-5 text-slate-600">
              {row.label}
            </span>

            <span className="shrink-0 text-right text-xs leading-5 text-slate-500">
              {row.value}
            </span>
          </div>
        ))}
      </div>

      {/* NOTE */}
      <div className="mt-3 rounded-[10px] bg-gray-100 px-3.5 py-3">
        <p className="text-xs leading-5 text-slate-500">
          This is an illustrative anatomy, not a real price. Your actual quote
          is generated live for your trip.
        </p>
      </div>
    </div>
  );
}