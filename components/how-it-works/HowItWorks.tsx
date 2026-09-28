"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden py-16 font-['Space_Grotesk'] sm:py-20 lg:py-24"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/how-it-works/hero.png"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>

      <div
        className={`relative mx-auto flex w-full max-w-[1280px] flex-col items-center gap-12 px-5 transition-all duration-1000 ease-out sm:px-8 lg:flex-row lg:items-start lg:justify-center lg:gap-20 lg:px-10 ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-12 opacity-0"
        }`}
      >
        {/* Left Content */}
        <div className="w-full max-w-[460px]">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.08em] text-yellow-500">
            Ride / How It Works
          </p>

          <h2 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl sm:leading-[1.1]">
            How Zoiko Rides
            <br />
            works
          </h2>

          <div className="my-7 h-1 w-24 bg-yellow-500" />

          <p className="max-w-[430px] text-base font-normal leading-6 text-slate-300">
            Choose your trip, see current options and a quote, confirm, get
            matched with a driver, take the trip, then wrap up with a receipt
            and support if you need it.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-3.5">
            <Link
              href="/get-a-ride"
              className="rounded-full bg-blue-600 px-6 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-600/25 active:translate-y-0"
            >
              Get a ride
            </Link>

            <Link
              href="/schedule-ride"
              className="rounded-full border border-white/50 px-6 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white/10 hover:shadow-lg hover:shadow-white/5 active:translate-y-0"
            >
              Schedule a ride
            </Link>
          </div>

          {/* Link */}
          <Link
            href="/compare-ride-options"
            className="group mt-7 inline-flex items-center rounded-full py-3 text-base font-semibold text-blue-500 transition-all duration-300 hover:text-blue-400"
          >
            Compare ride options

            <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1.5">
              →
            </span>
          </Link>
        </div>

        {/* Image */}
        <div
          className={`w-full max-w-[644px] transition-all delay-200 duration-1000 ease-out ${
            visible
              ? "translate-x-0 opacity-100"
              : "translate-x-12 opacity-0"
          }`}
        >
          <div className="group relative overflow-hidden rounded-[20px] border border-gray-800 bg-[#0B111A]">
            <img
              src="/images/how-it-works/how-it-works.png"
              alt="How Zoiko Rides works"
              className="block h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            />

            {/* Image hover overlay */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-blue-600/10 via-transparent to-yellow-500/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </div>
        </div>
      </div>
    </section>
  );
}