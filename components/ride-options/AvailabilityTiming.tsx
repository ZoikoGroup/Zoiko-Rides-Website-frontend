"use client";

import { useEffect, useRef, useState } from "react";

const availabilityStatuses = [
  {
    title: "Live · available",
    description:
      "Selectable now. Price and pickup timing are current.",
    dot: "bg-emerald-600",
  },
  {
    title: "Limited",
    description:
      "Fewer eligible vehicles nearby. Pickup timing may take longer.",
    dot: "bg-yellow-600",
  },
  {
    title: "Stale",
    description:
      "Data is older than trusted. Selection is blocked until it refreshes.",
    dot: "bg-gray-400",
  },
  {
    title: "Unavailable",
    description:
      "Not eligible for this trip right now. Your trip details are kept.",
    dot: "bg-red-600",
  },
  {
    title: "Not offered",
    description:
      "This option isn't offered for this pickup area.",
    dot: "bg-slate-300",
  },
  {
    title: "Degraded",
    description:
      "Some fields are temporarily unavailable — shown only if verified.",
    dot: "bg-slate-400",
  },
];

export default function AvailabilityTiming() {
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
        threshold: 0.15,
        rootMargin: "0px 0px -60px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-slate-50 py-16 font-['Space_Grotesk'] sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-16 xl:px-24">
        {/* HEADER */}
        <div
          className={`flex w-full flex-col items-start gap-3 transition-all duration-700 ease-out motion-reduce:transition-none ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <div className="flex flex-col items-start gap-3.5">
            <p className="text-xs font-semibold uppercase leading-5 tracking-tight text-blue-600">
              AVAILABILITY &amp; TIMING
            </p>

            <h2 className="text-3xl font-bold leading-10 tracking-tight text-gray-900 sm:text-4xl">
              We tell you the real state — not a guess.
            </h2>
          </div>

          <p
            className={`max-w-[560px] text-base font-normal leading-6 text-slate-600 transition-all delay-150 duration-700 ease-out motion-reduce:transition-none ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >
            Every option carries a plain-language status. Text and icons carry
            the meaning, not color alone.
          </p>
        </div>

        {/* STATUS CARDS */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {availabilityStatuses.map((status, index) => (
            <div
              key={status.title}
              className={`group flex min-h-[128px] flex-col items-start rounded-xl border border-slate-200 bg-white p-5 transition-all duration-600 ease-out motion-reduce:transition-none ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              } hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg`}
              style={{
                transitionDelay: isVisible
                  ? `${300 + index * 100}ms`
                  : "0ms",
              }}
            >
              {/* Status Dot */}
              <span
                className={`h-2.5 w-2.5 rounded-full ${status.dot} transition-transform duration-300 ease-out group-hover:scale-125`}
              />

              {/* Title */}
              <h3 className="mt-2.5 text-sm font-semibold leading-5 text-gray-900 transition-transform duration-300 group-hover:translate-x-0.5">
                {status.title}
              </h3>

              {/* Description */}
              <p className="mt-1 text-xs font-normal leading-5 text-slate-600">
                {status.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}