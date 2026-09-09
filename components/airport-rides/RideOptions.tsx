"use client";

import { useEffect, useRef, useState } from "react";

type Ride = {
  name: string;
  description: string;
  capacity: string;
  badge: string;
  badgeStyle: string;
  opacity?: string;
  capacityStyle?: string;
};

const rides: Ride[] = [
  {
    name: "Standard",
    description: "Everyday ride, fits up to 4.",
    capacity: "4 SEATS · 2 BAGS",
    badge: "Eligible",
    badgeStyle: "bg-emerald-50 text-blue-600",
  },
  {
    name: "Comfort",
    description: "Newer vehicle, extra legroom.",
    capacity: "4 SEATS · 2 BAGS",
    badge: "Eligible",
    badgeStyle: "bg-emerald-50 text-blue-600",
  },
  {
    name: "XL",
    description: "Extra room for groups or luggage.",
    capacity: "6 SEATS · 4 BAGS",
    badge: "Eligible",
    badgeStyle: "bg-emerald-50 text-blue-600",
  },
  {
    name: "Accessible",
    description: "Ramp/lift vehicle for this trip.",
    capacity: "RAMP / LIFT CONFIRMED",
    badge: "Assistance match",
    badgeStyle: "bg-green-100 text-emerald-600",
  },
  {
    name: "Premium",
    description: "Not confirmed for this trip's requirements.",
    capacity: "",
    badge: "Capability mismatch",
    badgeStyle: "bg-gray-200 text-zinc-500",
    opacity: "opacity-60",
    capacityStyle: "text-orange-800",
  },
];

export default function RideOptions() {
  const sectionRef = useRef<HTMLElement | null>(null);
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
        threshold: 0.12,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-hidden bg-stone-100 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div
          className={`
            flex w-full flex-col items-start gap-3
            transition-all duration-700 ease-out
            ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }
          `}
        >
          <p className="text-xs font-semibold leading-5 tracking-tight text-zinc-500">
            RIDE OPTIONS
          </p>

          <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-4xl">
            Eligible rides for this trip
          </h2>

          <p className="max-w-2xl pb-3 text-sm leading-6 text-zinc-600 sm:text-base">
            Only airport-capable options for your route are shown —
            matched against real capability data, not vehicle photos.
          </p>
        </div>

        {/* Requirements Bar */}
        <div
          className={`
            mt-7 flex w-full flex-col gap-5 rounded-3xl border border-stone-200
            bg-white p-4
            transition-all duration-700 ease-out
            sm:rounded-full sm:px-6 sm:py-2.5
            lg:flex-row lg:items-center lg:justify-between
            ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }
          `}
          style={{
            transitionDelay: "150ms",
          }}
        >
          {/* Requirements */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            {/* Passengers */}
            <div className="flex items-center gap-2">
              <svg
                viewBox="0 0 20 20"
                fill="none"
                className="h-4 w-4 shrink-0"
              >
                <circle
                  cx="7"
                  cy="6"
                  r="2.2"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  className="text-blue-600"
                />
                <path
                  d="M3.8 13c.3-2 1.5-3 3.2-3s2.9 1 3.2 3"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  className="text-blue-600"
                />
                <circle
                  cx="14.5"
                  cy="6.8"
                  r="1.8"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  className="text-blue-600"
                />
                <path
                  d="M12.3 13c.3-1.5 1.1-2.4 2.5-2.4 1.1 0 1.9.6 2.2 1.8"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  className="text-blue-600"
                />
              </svg>

              <span className="text-sm font-semibold text-zinc-900">
                2 passengers
              </span>
            </div>

            {/* Bags */}
            <div className="flex items-center gap-2">
              <svg
                viewBox="0 0 20 20"
                fill="none"
                className="h-4 w-4 shrink-0"
              >
                <rect
                  x="5"
                  y="6"
                  width="10"
                  height="10"
                  rx="1.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  className="text-blue-600"
                />
                <path
                  d="M7.5 6V4.8c0-.7.5-1.3 1.2-1.3h2.6c.7 0 1.2.6 1.2 1.3V6"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  className="text-blue-600"
                />
              </svg>

              <span className="text-sm font-semibold text-zinc-900">
                2 checked bags
              </span>

              <span className="text-sm text-zinc-500">
                (source-confirmed)
              </span>
            </div>

            {/* Wheelchair */}
            <div className="flex items-center gap-2">
              <svg
                viewBox="0 0 20 20"
                fill="none"
                className="h-4 w-4 shrink-0"
              >
                <circle
                  cx="10"
                  cy="10"
                  r="7"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  className="text-blue-600"
                />
                <circle
                  cx="10"
                  cy="9"
                  r="2.2"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  className="text-blue-600"
                />
              </svg>

              <span className="text-sm font-semibold text-zinc-900">
                Wheelchair-accessible needed
              </span>
            </div>
          </div>

          {/* Edit button */}
          <button
            type="button"
            className="
              shrink-0 rounded-full
              border border-zinc-900
              px-5 py-2.5
              text-sm font-semibold text-zinc-900
              transition-all duration-300
              hover:bg-zinc-900
              hover:text-white
              active:scale-95
            "
          >
            Edit requirements
          </button>
        </div>

        {/* Ride Cards */}
        <div
          className={`
            mt-5 grid w-full gap-4
            sm:grid-cols-2
            lg:grid-cols-5
          `}
        >
          {rides.map((ride, index) => (
            <div
              key={ride.name}
              className={`
                group flex min-h-[270px] flex-col overflow-hidden
                rounded-2xl border border-stone-200
                bg-white
                transition-all duration-700 ease-out
                hover:-translate-y-1
                hover:border-stone-300
                hover:shadow-lg
                ${ride.opacity ?? ""}
                ${
                  visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-12 opacity-0"
                }
              `}
              style={{
                transitionDelay: `${250 + index * 80}ms`,
              }}
            >
              {/* Image / vehicle area */}
              <div className="relative h-28 w-full overflow-hidden bg-zinc-200">
                {/* Add vehicle image here if available */}
                <div className="absolute inset-0 bg-gradient-to-br from-zinc-200 via-zinc-100 to-stone-200 transition-transform duration-500 group-hover:scale-105" />
              </div>

              {/* Card Content */}
              <div className="flex flex-1 flex-col p-4">
                {/* Badge */}
                <div
                  className={`
                    w-fit rounded-full
                    px-3.5 py-1.5
                    text-xs font-bold leading-4 tracking-tight
                    ${ride.badgeStyle}
                  `}
                >
                  {ride.badge}
                </div>

                {/* Name */}
                <h3 className="mt-3 text-base font-bold leading-6 text-zinc-900">
                  {ride.name}
                </h3>

                {/* Description */}
                <p className="mt-1 text-xs leading-5 text-zinc-600">
                  {ride.description}
                </p>

                {/* Capacity */}
                {ride.capacity && (
                  <p
                    className={`
                      mt-auto
                      pt-4
                      text-xs
                      font-bold
                      leading-4
                      tracking-tight
                      ${
                        ride.capacityStyle ??
                        "text-zinc-500"
                      }
                    `}
                  >
                    {ride.capacity}
                  </p>
                )}

                {/* Premium CTA */}
                {ride.name === "Premium" && (
                  <button
                    type="button"
                    className="
                      mt-auto
                      pt-4
                      text-left
                      text-xs
                      font-bold
                      leading-4
                      text-orange-800
                      transition-all
                      duration-300
                      hover:translate-x-1
                    "
                  >
                    Request assistance for
                    <br />
                    alternatives →
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}