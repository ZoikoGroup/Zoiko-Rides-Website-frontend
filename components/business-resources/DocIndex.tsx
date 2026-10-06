"use client";

import { useEffect, useRef, useState } from "react";

const resources = [
  {
    title: "Current",
    description: "Approved and up to date",
    color: "bg-[#22C55E]",
  },
  {
    title: "Limited",
    description: "Scoped by market or agreement",
    color: "bg-[#F59E0B]",
  },
  {
    title: "Stale",
    description: "Flagged, shown with a warning",
    color: "bg-[#FB923C]",
  },
  {
    title: "Unavailable",
    description: "Withdrawn or temporarily down",
    color: "bg-[#94A3B8]",
  },
];

export default function DocIndex() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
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
      className="w-full px-4 sm:px-6 lg:px-8"
    >
      <div
        className={`
          mx-auto w-full max-w-[1160px]
          rounded-2xl
          bg-white
          px-5 py-5 sm:px-6
          shadow-[0px_16px_40px_0px_rgba(15,23,42,0.08)]
          ring-1 ring-[#E5E7EB]
          transition-all duration-700 ease-out
          ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }
        `}
      >
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Title */}
          <div className="flex min-w-0 items-center gap-3">
            {/* Check Circle */}
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F1F5F9]">
              <span className="font-['Inter'] text-sm font-normal leading-5 text-[#22C55E]">
                ✓
              </span>
            </div>

            {/* Text */}
            <div className="min-w-0">
              <h3 className="font-['Inter'] text-base font-semibold leading-6 text-[#111827]">
                Zoiko Rides for Business — documentation index
              </h3>

              <p className="mt-0.5 font-['Inter'] text-xs font-normal leading-5 text-[#2563EB]">
                Public guidance, checked against the current Resource Registry
              </p>
            </div>
          </div>

          {/* Button */}
          <a
            href="#task-guide"
            className="
              w-full shrink-0 rounded-full
              bg-[#2563EB]
              px-4 py-2.5
              text-center
              font-['Inter'] text-sm font-semibold leading-5 text-white
              outline-none
              transition-all duration-200
              hover:-translate-y-0.5
              hover:bg-[#1D4ED8]
              hover:shadow-[0_8px_20px_rgba(37,99,235,0.25)]
              active:translate-y-0
              sm:w-auto
            "
          >
            Browse resources
          </a>
        </div>

        {/* Divider */}
        <div className="my-4 h-px w-full bg-[#E5E7EB]" />

        {/* Resource Status */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {resources.map((resource, index) => (
            <div
              key={resource.title}
              className={`
                group
                flex items-start gap-2
                rounded-lg p-2
                transition-all duration-300
                hover:bg-[#F8FAFC]
                hover:-translate-y-0.5
                ${
                  visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
                }
              `}
              style={{
                transitionDelay: visible
                  ? `${200 + index * 100}ms`
                  : "0ms",
              }}
            >
              {/* Status Dot */}
              <div className="flex w-4 shrink-0 justify-center pt-[5px]">
                <div
                  className={`
                    h-2 w-2 rounded-sm
                    ${resource.color}
                    transition-transform duration-300
                    group-hover:scale-125
                  `}
                />
              </div>

              {/* Content */}
              <div className="min-w-0">
                <h4 className="font-['Inter'] text-xs font-semibold leading-5 text-[#111827]">
                  {resource.title}
                </h4>

                <p className="mt-0.5 font-['Inter'] text-xs font-normal leading-4 text-[#2563EB]">
                  {resource.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}