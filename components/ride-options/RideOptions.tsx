"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function RideOptions() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(section);
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-hidden bg-slate-50 py-16 font-['Space_Grotesk'] sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-16 xl:px-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          {/* LEFT COLUMN */}
          <div
            className={`flex w-full flex-col items-start transition-all duration-800 ease-out motion-reduce:transition-none ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "-translate-x-12 opacity-0"
            }`}
          >
            {/* LABEL */}
            <p className="text-xs font-semibold uppercase tracking-tight text-blue-600">
              RIDE / RIDE OPTIONS
            </p>

            {/* HEADING */}
            <h2
              className={`mt-3 text-4xl font-bold leading-tight tracking-tight text-gray-900 transition-all delay-100 duration-700 ease-out motion-reduce:transition-none sm:text-5xl ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
            >
              Ride options.
            </h2>

            {/* DESCRIPTION */}
            <p
              className={`mt-5 max-w-[520px] text-base font-normal leading-6 text-slate-600 transition-all delay-200 duration-700 ease-out motion-reduce:transition-none ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
            >
              Enter your pickup and destination to see what&apos;s currently
              offered for your trip — with price, pickup timing and what each
              option can carry, confirmed before you book.
            </p>

            {/* FORM CARD */}
            <div
              className={`mt-8 w-full rounded-2xl border border-slate-200 bg-white p-5 shadow-[0px_12px_32px_0px_rgba(15,23,42,0.06)] transition-all delay-300 duration-700 ease-out motion-reduce:transition-none sm:p-6 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              } hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0px_18px_40px_0px_rgba(15,23,42,0.09)]`}
            >
              {/* PICKUP */}
              <div className="group flex cursor-text items-center gap-3 rounded-xl border border-slate-200 px-4 py-3.5 transition-all duration-300 hover:border-blue-400 hover:bg-blue-50/30">
                <span className="h-2 w-2 shrink-0 rounded-sm bg-blue-600 transition-transform duration-300 group-hover:scale-125" />

                <span className="truncate text-base font-normal text-neutral-500">
                  Enter pickup location
                </span>
              </div>

              {/* DESTINATION */}
              <div className="group mt-2.5 flex cursor-text items-center gap-3 rounded-xl border border-slate-200 px-4 py-3.5 transition-all duration-300 hover:border-orange-400 hover:bg-orange-50/30">
                <span className="h-2 w-2 shrink-0 rounded-sm bg-orange-500 transition-transform duration-300 group-hover:scale-125" />

                <span className="truncate text-base font-normal text-neutral-500">
                  Where to?
                </span>
              </div>

              {/* BUTTONS */}
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  className="rounded-full bg-blue-600 px-5 py-3 text-center text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg active:translate-y-0 active:scale-[0.98] motion-reduce:transform-none"
                >
                  See ride options
                </button>

                <button
                  type="button"
                  className="rounded-full border border-gray-900 bg-white px-5 py-3 text-center text-sm font-semibold text-gray-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-900 hover:text-white hover:shadow-md active:translate-y-0 active:scale-[0.98] motion-reduce:transform-none"
                >
                  Use current location
                </button>
              </div>

              {/* INFO */}
              <div className="mt-5 flex items-start gap-2">
                <span className="flex h-4 w-3 shrink-0 items-center justify-center rounded-md border border-slate-600 text-[10px] leading-4 text-slate-600 transition-colors duration-300">
                  i
                </span>

                <p className="text-xs font-normal leading-5 text-slate-600">
                  Options, price and pickup timing are confirmed once you enter
                  a destination.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div
            className={`w-full transition-all delay-200 duration-900 ease-out motion-reduce:transition-none ${
              isVisible
                ? "translate-x-0 scale-100 opacity-100"
                : "translate-x-14 scale-[0.97] opacity-0"
            }`}
          >
            <div className="group relative min-h-[380px] overflow-hidden rounded-[20px] bg-black/20 transition-all duration-500 hover:shadow-2xl sm:min-h-[440px] lg:min-h-[500px]">
              {/* BACKGROUND IMAGE */}
              <Image
                src="/images/ride-options/ride-options.png"
                alt="Ride options"
                fill
                priority
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105 motion-reduce:transition-none"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />

              {/* DARK GRADIENT */}
              <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/55 to-gray-900/20 transition-opacity duration-500 group-hover:opacity-95" />

              {/* RIDE PREVIEW */}
              <div className="relative z-10 flex h-full min-h-[380px] flex-col justify-end p-5 sm:min-h-[440px] sm:p-7 lg:min-h-[500px]">
                {/* STATUS */}
                <div
                  className={`mb-3 w-fit rounded-full bg-slate-100 px-2.5 py-1 transition-all delay-500 duration-700 ease-out motion-reduce:transition-none ${
                    isVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-4 opacity-0"
                  }`}
                >
                  <span className="text-xs font-semibold leading-4 text-slate-600">
                    INFORM MODE — no trip entered yet
                  </span>
                </div>

                {/* RIDE OPTION 1 */}
                <div
                  className={`group/ride flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-sm transition-all duration-500 motion-reduce:transition-none ${
                    isVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-6 opacity-0"
                  } hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/10`}
                  style={{
                    transitionDelay: isVisible ? "600ms" : "0ms",
                  }}
                >
                  <div className="flex flex-1 flex-col gap-2">
                    <div className="h-2.5 w-48 rounded-full bg-white/20 transition-all duration-500 group-hover/ride:w-52 sm:w-60" />
                    <div className="h-2.5 w-28 rounded-full bg-white/20" />
                  </div>

                  <div className="ml-4 h-4 w-11 rounded bg-white/20 transition-transform duration-300 group-hover/ride:scale-105" />
                </div>

                {/* RIDE OPTION 2 */}
                <div
                  className={`group/ride mt-2.5 flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-all duration-500 motion-reduce:transition-none ${
                    isVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-6 opacity-0"
                  } hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/10`}
                  style={{
                    transitionDelay: isVisible ? "700ms" : "0ms",
                  }}
                >
                  <div className="flex flex-1 flex-col gap-2">
                    <div className="h-2.5 w-40 rounded-full bg-white/20 transition-all duration-500 group-hover/ride:w-44 sm:w-48" />
                    <div className="h-2.5 w-24 rounded-full bg-white/20 sm:w-28" />
                  </div>

                  <div className="ml-4 h-4 w-11 rounded bg-white/20 transition-transform duration-300 group-hover/ride:scale-105" />
                </div>

                {/* RIDE OPTION 3 */}
                <div
                  className={`group/ride mt-2.5 flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-all duration-500 motion-reduce:transition-none ${
                    isVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-6 opacity-0"
                  } hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/10`}
                  style={{
                    transitionDelay: isVisible ? "800ms" : "0ms",
                  }}
                >
                  <div className="flex flex-1 flex-col gap-2">
                    <div className="h-2.5 w-44 rounded-full bg-white/20 transition-all duration-500 group-hover/ride:w-48 sm:w-56" />
                    <div className="h-2.5 w-24 rounded-full bg-white/20 sm:w-28" />
                  </div>

                  <div className="ml-4 h-4 w-11 rounded bg-white/20 transition-transform duration-300 group-hover/ride:scale-105" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}