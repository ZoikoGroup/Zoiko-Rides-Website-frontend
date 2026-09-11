"use client";

import { useEffect, useRef, useState } from "react";

export default function Resources() {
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
      className={`overflow-hidden bg-[#101827] px-5 py-16 transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-20 xl:px-0 ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_559px] lg:gap-12">

          {/* LEFT CONTENT */}
          <div className="flex flex-col items-start">
            <p className="text-xs font-semibold leading-5 tracking-tight text-indigo-300">
              BUSINESS / RESOURCES
            </p>

            <h2 className="mt-2 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              Business resources.
            </h2>

            {/* DESCRIPTION */}
            <p className="mt-4 max-w-[540px] text-base leading-6 text-slate-300">
              Guides and documentation for setting up and managing Zoiko Rides
              for your team — browse by task or search current guidance.
            </p>

            {/* SEARCH */}
            <div className="mt-5 flex w-full max-w-[560px] flex-col gap-3 rounded-2xl bg-white p-3 shadow-[0_20px_44px_rgba(0,0,0,0.35)] sm:flex-row sm:items-center sm:gap-3 sm:px-5 sm:py-4">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  className="shrink-0 text-gray-500"
                >
                  <circle
                    cx="7.8"
                    cy="7.8"
                    r="5.3"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path
                    d="m12 12 3.5 3.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>

                <input
                  type="text"
                  placeholder='Search Business resources — e.g. "add a delegate"'
                  className="min-w-0 flex-1 bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-500 sm:text-base"
                />
              </div>

              <button
                type="button"
                className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md"
              >
                Search
              </button>
            </div>

            {/* ACTIONS */}
            <div className="mt-3 flex flex-wrap gap-3">
              <button
                type="button"
                className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-gray-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-100 hover:shadow-md"
              >
                Explore resources
              </button>

              <button
                type="button"
                className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/10"
              >
                Business sign in →
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="group relative h-[360px] w-full overflow-hidden rounded-[20px] border border-white/10 sm:h-[378px]">
            <img
              src="/images/business-resources/business-resources.png"
              alt="Zoiko business resources"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />

            {/* IMAGE LABEL */}
            <div className="absolute bottom-5 left-5 rounded-[10px] bg-[#101827]/85 px-4 py-2.5 backdrop-blur-[2px] transition-all duration-300 group-hover:-translate-y-1">
              <p className="text-xs font-semibold leading-5 text-white">
                Public documentation — no sign-in required to browse
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}