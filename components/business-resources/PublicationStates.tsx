"use client";

import { useEffect, useRef, useState } from "react";

const states = [
  {
    name: "Draft",
    color: "#64748B",
    description:
      "Not yet published — never shown in browse or search.",
  },
  {
    name: "In review",
    color: "#3B82F6",
    description:
      "Under review — not shown as current guidance.",
  },
  {
    name: "Published · current",
    color: "#22C55E",
    description:
      "Approved and current. Appears in browse and search.",
  },
  {
    name: "Published · limited",
    color: "#F97316",
    description:
      "Current, with a visible scope qualifier (market, agreement).",
  },
  {
    name: "Stale · review required",
    color: "#EA580C",
    description:
      "Flagged for review — shown with a currentness warning.",
  },
  {
    name: "Superseded",
    color: "#475569",
    description:
      "Replaced by a current resource; routes to the replacement.",
  },
  {
    name: "Withdrawn",
    color: "#EF4444",
    description:
      "No longer published. Not shown as current or recommended.",
  },
  {
    name: "Unavailable",
    color: "#94A3B8",
    description:
      "Temporarily inaccessible — never shown as a dead link.",
  },
];

export default function PublicationStates() {
  const sectionRef = useRef<HTMLDivElement>(null);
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
      className="w-full bg-[#F5F5F4] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1152px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`max-w-[760px] transition-all duration-700 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-3.5">
            <div className="text-xs font-semibold uppercase leading-5 tracking-tight text-blue-600 font-['Inter']">
              HOW WE LABEL GUIDANCE
            </div>

            <h2 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl sm:leading-10 font-['Inter']">
              Publication state, made visible.
            </h2>

            <p className="max-w-[740px] text-sm font-normal leading-6 text-[#334155] sm:text-base font-['Inter']">
              Every resource carries one of these states near its title, so
              you always know whether it&apos;s current.
            </p>
          </div>
        </div>

        {/* State Cards */}
        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {states.map((state, index) => (
            <div
              key={state.name}
              className={`group rounded-xl border border-[#D6D3D1] bg-white p-4 transition-all duration-500 hover:-translate-y-1 hover:border-[#A8A29E] hover:shadow-md ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
              style={{
                transitionDelay: `${index * 70}ms`,
              }}
            >
              {/* State name */}
              <div className="flex items-center gap-2">
                <span
                  className="h-2 w-2 shrink-0 rounded-sm"
                  style={{ backgroundColor: state.color }}
                />

                <h3 className="text-sm font-semibold leading-5 text-gray-900 font-['Inter']">
                  {state.name}
                </h3>
              </div>

              {/* Description */}
              <p className="mt-1.5 text-xs font-normal leading-4 text-[#334155] font-['Inter']">
                {state.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}