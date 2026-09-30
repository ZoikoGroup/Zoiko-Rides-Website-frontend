"use client";

import Link from "next/link";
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
      { threshold: 0.12 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`w-full bg-white lg:bg-stone-100 py-14 font-['Space_Grotesk'] border-t border-stone-200 transition-all duration-700 ease-out sm:py-16 lg:py-20 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 md:px-10 lg:px-12">
        {/* Heading */}
        <div className="flex flex-col items-start gap-2 sm:gap-3.5">
          <p className="text-xs font-semibold leading-5 tracking-tight text-blue-600 lg:text-zinc-500 uppercase">
            Flight details
          </p>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-zinc-900">
            Only asked for when it actually helps
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 font-['Inter'] leading-5 max-w-lg lg:hidden">
            Adding your flight can help us evaluate timing and, where enabled,
            trip assurance — it&apos;s never required to book.
          </p>
        </div>

        {/* Mobile View (< lg) */}
        <div className="mt-6 flex flex-col gap-6 lg:hidden">
          <div className="w-full overflow-hidden rounded-2xl bg-zinc-100 border border-stone-200 shadow-sm">
            <img
              src="/images/airport-rides/flight.png"
              alt="Flight details assistance"
              className="w-full h-44 sm:h-64 object-cover"
            />
          </div>

          <div className="w-full rounded-[20px] border border-stone-200 bg-white p-4 sm:p-6 shadow-sm flex flex-col gap-3">
            <div className="rounded-[10px] border border-stone-200 px-3.5 py-2.5 transition-colors focus-within:border-blue-500">
              <label className="block text-xs font-semibold tracking-tight text-zinc-500 font-['Space_Grotesk']">
                Airline
              </label>
              <input
                type="text"
                placeholder="e.g. ZK Air"
                className="mt-0.5 w-full border-0 bg-transparent p-0 text-sm text-zinc-800 placeholder:text-zinc-400 focus:outline-none font-['Inter']"
              />
            </div>

            <div className="rounded-[10px] border border-stone-200 px-3.5 py-2.5 transition-colors focus-within:border-blue-500">
              <label className="block text-xs font-semibold tracking-tight text-zinc-500 font-['Space_Grotesk']">
                Flight number
              </label>
              <input
                type="text"
                placeholder="e.g. ZK 214"
                className="mt-0.5 w-full border-0 bg-transparent p-0 text-sm text-zinc-800 placeholder:text-zinc-400 focus:outline-none font-['Inter']"
              />
            </div>

            <div className="mt-1 flex items-center gap-2.5">
              <button
                type="button"
                className="flex-1 rounded-[100px] bg-blue-600 py-3 px-4 text-center text-xs font-semibold text-white shadow-sm transition-all hover:bg-blue-700"
              >
                Add flight details
              </button>
              <Link
                href="#ride-options"
                className="flex-1 rounded-[100px] border border-stone-300 py-3 px-4 text-center text-xs font-semibold text-zinc-900 transition-all hover:bg-stone-50"
              >
                Skip
              </Link>
            </div>

            <div className="mt-1 flex flex-wrap gap-2">
              <span className="rounded-full bg-emerald-50 border border-emerald-200/50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
                Match found
              </span>
              <span className="rounded-full bg-amber-50 border border-amber-200/50 px-2.5 py-1 text-xs font-semibold text-amber-600">
                Multiple matches
              </span>
              <span className="rounded-full bg-red-50 border border-red-200/50 px-2.5 py-1 text-xs font-semibold text-red-600">
                Invalid number
              </span>
              <span className="rounded-full bg-slate-100 border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600">
                No match
              </span>
            </div>

            <div className="mt-2 rounded-[10px] bg-slate-50 border border-slate-200/60 p-3.5">
              <p className="text-xs text-zinc-600 font-['Inter'] leading-5">
                Provider outage — retry lookup. When flight lookup is
                unavailable, you can still continue — we&apos;ll show a visible
                retry option instead of blocking your trip.
              </p>
            </div>
          </div>
        </div>

        {/* Desktop Cards Grid (lg and above) */}
        <div className="mt-8 hidden lg:grid grid-cols-2 gap-10">
          <FlightForm visible={visible} />
          <ProviderCard visible={visible} />
        </div>
      </div>
    </section>
  );
}

function FlightForm({ visible }: { visible: boolean }) {
  return (
    <div
      className={`flex min-h-[380px] flex-col rounded-[20px] border border-stone-200 bg-white p-7 lg:p-8 shadow-[0_15px_40px_-30px_rgba(12,19,35,0.25)] transition-all duration-700 ease-out hover:-translate-y-1 hover:shadow-[0_22px_45px_-28px_rgba(12,19,35,0.3)] ${
        visible ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"
      }`}
    >
      {/* Info Banner */}
      <div className="flex min-h-16 items-center rounded-[10px] bg-emerald-50 px-4 py-3.5">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          className="shrink-0 text-blue-600"
        >
          <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8 7v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="8" cy="4.5" r=".8" fill="currentColor" />
        </svg>

        <p className="ml-3 text-sm leading-5 text-sky-900 font-['Inter']">
          Adding your flight can help us evaluate timing and, where enabled,
          trip assurance — it&apos;s never required to book.
        </p>
      </div>

      {/* Inputs */}
      <div className="mt-7 grid grid-cols-2 gap-3">
        <Input label="AIRLINE" placeholder="e.g. ZK Air" />
        <Input label="FLIGHT NUMBER" placeholder="e.g. ZK 214" />
      </div>

      {/* Buttons */}
      <div className="mt-5 flex gap-3">
        <button
          type="button"
          className="rounded-full bg-blue-600 px-6 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg"
        >
          Add flight details
        </button>

        <Link
          href="#ride-options"
          className="rounded-full border border-zinc-900 px-6 py-3.5 text-base font-semibold text-zinc-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-900 hover:text-white"
        >
          Continue without flight details
        </Link>
      </div>

      {/* Statuses */}
      <div className="mt-5 flex flex-wrap gap-2.5">
        <span className="rounded-full bg-emerald-50 text-blue-600 px-3.5 py-1.5 text-xs font-semibold leading-4 tracking-tight">
          Match found
        </span>
        <span className="rounded-full bg-orange-100 text-yellow-700 px-3.5 py-1.5 text-xs font-semibold leading-4 tracking-tight">
          Multiple matches
        </span>
        <span className="rounded-full bg-gray-200 text-zinc-500 px-3.5 py-1.5 text-xs font-semibold leading-4 tracking-tight">
          Invalid number
        </span>
        <span className="rounded-full bg-gray-200 text-zinc-500 px-3.5 py-1.5 text-xs font-semibold leading-4 tracking-tight">
          No match
        </span>
      </div>
    </div>
  );
}

function Input({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <div className="group rounded-[10px] border border-stone-200 px-4 py-3 transition-all duration-300 hover:border-blue-400 hover:shadow-sm">
      <label className="block text-xs font-bold leading-4 tracking-tight text-zinc-500">
        {label}
      </label>
      <input
        type="text"
        placeholder={placeholder}
        className="mt-1 w-full border-0 bg-transparent p-0 text-base font-normal leading-6 text-zinc-900 outline-none placeholder:text-gray-400"
      />
    </div>
  );
}

function ProviderCard({ visible }: { visible: boolean }) {
  return (
    <div
      className={`relative min-h-[380px] overflow-hidden rounded-[20px] bg-gray-900 transition-all duration-700 ease-out ${
        visible ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
      }`}
    >
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
        style={{
          backgroundImage: "url('/images/airport-rides/flight.png')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/10 via-gray-900/30 to-gray-900/95" />

      <div className="absolute inset-x-0 bottom-0 p-6">
        <span className="inline-flex rounded-full bg-white/20 px-3.5 py-1.5 text-xs font-bold leading-4 tracking-tight text-white backdrop-blur-sm">
          Provider outage — retry lookup
        </span>

        <p className="mt-2.5 max-w-[520px] text-sm leading-5 text-gray-200 font-['Inter']">
          When flight lookup is unavailable, you can still continue — we&apos;ll
          show a visible retry option instead of blocking your trip.
        </p>
      </div>
    </div>
  );
}