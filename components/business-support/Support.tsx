"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function Support() {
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
      className={`overflow-hidden bg-gray-900 px-5 pt-16 pb-16 font-['Space_Grotesk'] transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:pt-20 xl:px-0 ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_644px] lg:gap-12">

          {/* LEFT CONTENT */}
          <div className="flex flex-col items-start">

            <p className="text-xs font-semibold leading-5 tracking-tight text-yellow-500">
              BUSINESS / SUPPORT
            </p>

            <h2 className="mt-2 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              Get help with Zoiko
              <br className="hidden sm:block" />
              Rides for Business
            </h2>

            {/* YELLOW LINE */}
            <div className="my-5 h-1 w-24 bg-yellow-500 transition-all duration-500 hover:w-28" />

            <p className="max-w-[500px] text-base leading-6 text-slate-300">
              Tell us what you need help with, and we&apos;ll route you to the
              right Business support path — no generic contact form required.
            </p>

            {/* BUTTONS */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">

              <a
                href="#help-categories"
                className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-lg"
              >
                Get Business help
              </a>

              <button
                type="button"
                className="rounded-full border border-white/50 px-6 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-gray-900"
              >
                Business sign in
              </button>

            </div>

            {/* RESOURCE LINK */}
            <Link
              href="/business-resources"
              className="mt-4 inline-flex items-center rounded-full py-2 text-base font-semibold text-blue-600 transition-all duration-300 hover:translate-x-1 hover:text-blue-400"
            >
              Browse resources →
            </Link>

            {/* SAFETY NOTICE */}
            <Link
              href="/safety"
              className="mt-4 flex flex-wrap items-center gap-2 rounded-full border border-yellow-500/30 bg-yellow-500/10 px-4 py-2 transition-all duration-300 hover:border-yellow-500/50 hover:bg-yellow-500/20"
            >
              <svg
                width="14"
                height="16"
                viewBox="0 0 14 16"
                fill="none"
                className="shrink-0"
              >
                <path
                  d="M7 1.5 12 3.5v4.2c0 3.1-2 5.6-5 6.8-3-1.2-5-3.7-5-6.8V3.5l5-2Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  className="text-yellow-500"
                />
                <path
                  d="M7 5v3"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  className="text-yellow-500"
                />
                <circle
                  cx="7"
                  cy="10.5"
                  r=".7"
                  fill="currentColor"
                  className="text-yellow-500"
                />
              </svg>

              <span className="text-xs font-semibold leading-5 text-yellow-500">
                Safety emergency? Get urgent safety help
              </span>
            </Link>

          </div>

          {/* RIGHT IMAGE */}
          <div className="group relative w-full overflow-hidden rounded-[20px]">
            <img
              src="/images/business-support/business-support.png"
              alt="Zoiko Rides Business support"
              className="h-[320px] w-full rounded-[20px] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:h-[380px] lg:h-[380px]"
            />
          </div>

        </div>
      </div>
    </section>
  );
}