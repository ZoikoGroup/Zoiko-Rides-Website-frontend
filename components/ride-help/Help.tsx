"use client";

import { useEffect, useRef, useState } from "react";

export default function Help() {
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
      className={`relative overflow-hidden bg-transparent px-5 py-16 transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-20 xl:px-0 ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-10 opacity-0"
      }`}
    >
      {/* BACKGROUND IMAGE */}
      <img
        src="/images/ride-help/hero.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 z-0 h-full w-full object-cover opacity-100"
      />

      {/* CONTENT */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col items-center gap-3.5">
        {/* LABEL */}
        <div className="flex w-full justify-center">
          <p className="text-center text-xs font-semibold leading-5 tracking-tight text-[#6D9FEA]">
            HELP
          </p>
        </div>

        {/* TITLE */}
        <h2 className="text-center text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
          How can we help?
        </h2>

        {/* DESCRIPTION */}
        <p className="max-w-[560px] text-center text-base leading-6 text-slate-300">
          Search Help for a fast, source-backed answer — or browse topics
          below.
        </p>

        {/* SEARCH AREA */}
        <div className="mt-2 flex w-full max-w-[640px] flex-col gap-4">
          {/* SEARCH BAR */}
          <div className="flex w-full flex-col gap-3 rounded-full bg-white p-2 pl-5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)] transition-all duration-300 focus-within:shadow-[0_30px_70px_-20px_rgba(0,0,0,0.6)] sm:flex-row sm:items-center sm:gap-2">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="shrink-0 text-gray-500"
              >
                <circle
                  cx="6.8"
                  cy="6.8"
                  r="4.3"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="m10 10 3.2 3.2"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>

              <input
                type="text"
                placeholder="Search Help"
                className="min-w-0 flex-1 bg-transparent text-base text-gray-900 outline-none placeholder:text-gray-500"
              />
            </div>

            <button
              type="button"
              className="rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md"
            >
              Search
            </button>
          </div>

          {/* TRIP HELP */}
          <div className="flex justify-center">
            <button
              type="button"
              className="rounded-full px-2 py-3.5 text-base font-semibold text-blue-400 transition-all duration-300 hover:-translate-y-0.5 hover:text-blue-300"
            >
              Get help with a trip →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}