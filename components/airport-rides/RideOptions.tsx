"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Ride = {
  name: string;
  description: string;
  capacity: string;
  badge: string;
  badgeStyle: string;
  image: string;
  opacity?: string;
  capacityStyle?: string;
  isPrimary?: boolean;
};

const rides: Ride[] = [
  {
    name: "Standard",
    description: "Everyday ride, fits up to 4.",
    capacity: "4 SEATS · 2 BAGS",
    badge: "Eligible",
    badgeStyle:
      "bg-emerald-50 text-emerald-600 border border-emerald-200/50",
    image: "/images/airport-rides/image1.png",
    isPrimary: true,
  },
  {
    name: "Comfort",
    description: "Newer vehicle, extra legroom.",
    capacity: "4 SEATS · 2 BAGS",
    badge: "Eligible",
    badgeStyle:
      "bg-emerald-50 text-emerald-600 border border-emerald-200/50",
    image: "/images/airport-rides/image2.png",
  },
  {
    name: "XL",
    description: "Extra room for groups or luggage.",
    capacity: "6 SEATS · 4 BAGS",
    badge: "Eligible",
    badgeStyle:
      "bg-emerald-50 text-emerald-600 border border-emerald-200/50",
    image: "/images/airport-rides/image3.png",
  },
  {
    name: "Accessible",
    description: "Ramp/lift vehicle for this trip.",
    capacity: "RAMP / LIFT CONFIRMED",
    badge: "Assistance match",
    badgeStyle:
      "bg-emerald-50 text-emerald-600 border border-emerald-200/50",
    image: "/images/airport-rides/image4.png",
  },
  {
    name: "Premium",
    description: "Not confirmed for this trip's requirements.",
    capacity: "",
    badge: "Capability mismatch",
    badgeStyle:
      "bg-red-50 text-red-600 border border-red-200/50",
    image: "/images/airport-rides/image5.png",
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
      id="ride-options"
      ref={sectionRef}
      className="w-full overflow-hidden border-t border-stone-200 bg-stone-100 py-16 font-['Space_Grotesk'] sm:py-20 lg:py-24"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start px-5 sm:px-8 lg:px-10">

        {/* Header */}
        <div
          className={`flex w-full flex-col items-start gap-2 transition-all duration-700 ease-out sm:gap-3 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold uppercase leading-5 tracking-tight text-blue-600 sm:text-zinc-500">
            RIDE OPTIONS
          </p>

          <h2 className="max-w-2xl text-2xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-4xl">
            Eligible rides for this trip
          </h2>

          <p className="max-w-2xl font-['Inter'] text-xs leading-5 text-zinc-600 sm:text-base sm:leading-6">
            Only airport capable options for your route are shown — matched
            against real capability data, not vehicle photos.
          </p>
        </div>

        {/* Requirements Bar - Desktop */}
        <div
          className={`mt-6 hidden w-full flex-col gap-5 rounded-3xl border border-stone-200 bg-white p-4 shadow-sm transition-all duration-700 ease-out sm:mt-7 sm:flex sm:rounded-full sm:px-6 sm:py-2.5 lg:flex-row lg:items-center lg:justify-between ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
          style={{ transitionDelay: "150ms" }}
        >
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

              <span className="font-['Inter'] text-sm text-zinc-500">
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
                Wheelchair accessible needed
              </span>
            </div>
          </div>

          <Link
            href="#airport-booking"
            className="shrink-0 rounded-full border border-zinc-900 px-5 py-2.5 text-sm font-semibold text-zinc-900 transition-all duration-300 hover:bg-zinc-900 hover:text-white"
          >
            Edit requirements
          </Link>
        </div>

        {/* Mobile Requirements */}
        <div className="mt-4 flex w-full flex-col gap-2.5 sm:hidden">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-stone-200/80 px-2.5 py-1 font-['Inter'] text-xs font-medium text-zinc-700">
              2 passengers
            </span>

            <span className="rounded-full bg-stone-200/80 px-2.5 py-1 font-['Inter'] text-xs font-medium text-zinc-700">
              2 checked bags (source confirmed)
            </span>

            <span className="rounded-full bg-stone-200/80 px-2.5 py-1 font-['Inter'] text-xs font-medium text-zinc-700">
              Wheelchair accessible needed
            </span>
          </div>

          <Link
            href="#airport-booking"
            className="w-fit font-['Inter'] text-xs font-semibold text-blue-600 underline"
          >
            Edit requirements
          </Link>
        </div>

        {/* Ride Cards */}
        <div className="no-scrollbar -mx-5 mt-6 flex w-full gap-3.5 overflow-x-auto px-5 pb-4 pt-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:px-0 lg:grid-cols-5">
          {rides.map((ride, index) => (
            <div
              key={ride.name}
              className={`flex min-h-[220px] w-56 shrink-0 flex-col overflow-hidden rounded-2xl border sm:w-auto ${
                ride.isPrimary
                  ? "border-blue-600 shadow-[0px_0px_0px_3px_rgba(36,87,255,0.10)]"
                  : "border-stone-200"
              } bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-lg ${
                ride.opacity ?? ""
              } ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-12 opacity-0"
              }`}
              style={{
                transitionDelay: `${150 + index * 70}ms`,
              }}
            >
              {/* Vehicle Image */}
              <div className="relative h-20 w-full overflow-hidden border-b border-stone-100 bg-zinc-100 sm:h-24">
                <Image
                  src={ride.image}
                  alt={`${ride.name} ride`}
                  fill
                  sizes="(max-width: 640px) 224px, (max-width: 1024px) 50vw, 20vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  priority={index === 0}
                />
              </div>

              {/* Card Content */}
              <div className="flex flex-1 flex-col p-3.5 sm:p-4">

                {/* Badge */}
                <span
                  className={`w-fit rounded-full px-2.5 py-1 text-xs font-semibold ${ride.badgeStyle}`}
                >
                  {ride.badge}
                </span>

                {/* Ride Name */}
                <h3 className="mt-2 text-sm font-bold leading-6 text-zinc-900 sm:text-base">
                  {ride.name}
                </h3>

                {/* Description */}
                <p className="mt-0.5 font-['Inter'] text-xs leading-4 text-zinc-600">
                  {ride.description}
                </p>

                {/* Capacity */}
                {ride.capacity && (
                  <p
                    className={`mt-auto pt-3 font-['Inter'] text-[11px] font-bold tracking-tight ${
                      ride.capacityStyle ?? "text-zinc-500"
                    }`}
                  >
                    {ride.capacity}
                  </p>
                )}

                {/* Premium Alternative */}
                {ride.name === "Premium" && (
                  <Link
                    href="/airport-alternatives"
                    className="mt-auto pt-3 text-left font-['Inter'] text-xs font-semibold text-blue-600 underline"
                  >
                    Request assistance for alternatives →
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}