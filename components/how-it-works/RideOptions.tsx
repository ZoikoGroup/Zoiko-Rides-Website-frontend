"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const rideOptions = [
  {
    title: "Request now",
    description:
      "For when you need a ride right away, based on what's currently available near you.",
    image: "/images/how-it-works/request-now.png",
    button: "Get a ride",
    href: "/get-a-ride",
    highlighted: true,
    icon: "now",
    points: [
      "Uses current availability and eligibility",
      "Matching happens right after you confirm",
      "Fastest path from request to pickup",
    ],
  },
  {
    title: "Schedule ahead",
    description:
      "Future planning with capacity held for your trip — not just an on-demand request with a delay timer.",
    image: "/images/how-it-works/schedule-ahead.png",
    button: "Schedule a ride",
    href: "/schedule-ride",
    highlighted: false,
    icon: "schedule",
    points: [
      "Capacity is reserved ahead of your pickup time",
      "Driver matching typically happens closer to pickup",
      "Assignment can still change before pickup",
    ],
  },
];

function OptionIcon({ type }: { type: string }) {
  if (type === "now") {
    return (
      <div className="relative h-5 w-5">
        <div className="absolute left-[2.5px] top-[2.5px] h-3.5 w-3.5 rounded-full border-2 border-blue-600" />
        <div className="absolute left-[10px] top-[5px] h-1.5 w-0.5 rotate-45 bg-blue-600" />
      </div>
    );
  }

  return (
    <div className="relative h-5 w-5">
      <div className="absolute left-[2.5px] top-[4px] h-3.5 w-3.5 rounded-md border-2 border-blue-600" />
      <div className="absolute left-[2.5px] top-[2.5px] h-1.5 w-3.5 rounded-t-md border-2 border-blue-600" />
    </div>
  );
}

export default function RideOptions() {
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
      {
        threshold: 0.15,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-hidden bg-stone-100 py-20 font-['Space_Grotesk'] sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1760px] px-5 sm:px-8 lg:px-16 xl:px-36">
        {/* Heading */}
        <div
          className={`transition-all duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold uppercase leading-5 tracking-tight text-zinc-500">
            Two ways to ride
          </p>

          <h2 className="mt-3.5 max-w-[600px] text-3xl font-bold leading-[1.08] tracking-tight text-zinc-900 sm:text-4xl lg:text-[46px]">
            Request now, or schedule ahead
          </h2>
        </div>

        {/* Cards */}
        <div className="mt-10 grid gap-7 lg:grid-cols-2">
          {rideOptions.map((option, index) => (
            <article
              key={option.title}
              className={`group rounded-[20px] border bg-white p-5 transition-all duration-700 ease-out sm:p-8 ${
                option.highlighted
                  ? "border-blue-600 shadow-[0_20px_50px_-30px_rgba(36,87,255,0.35)]"
                  : "border-stone-200"
              } ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-12 opacity-0"
              }`}
              style={{
                transitionDelay: `${index * 150}ms`,
              }}
            >
              {/* Image */}
              <div className="relative h-48 w-full overflow-hidden rounded-[10px] bg-stone-100 sm:h-56">
                <img
                  src={option.image}
                  alt={option.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>

              {/* Title */}
              <div className="mt-5 flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50">
                  <OptionIcon type={option.icon} />
                </div>

                <h3 className="text-xl font-bold leading-7 tracking-tight text-zinc-900">
                  {option.title}
                </h3>
              </div>

              {/* Description */}
              <p className="mt-4 text-sm font-normal leading-6 text-zinc-600 sm:text-base">
                {option.description}
              </p>

              {/* Points */}
              <ul className="mt-5 flex flex-col gap-2.5">
                {option.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm font-normal leading-5 text-zinc-600"
                  >
                    <span className="mt-1.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center">
                      <span className="h-1.5 w-2.5 rotate-[-45deg] border-b-[1.5px] border-l-[1.5px] border-blue-600" />
                    </span>

                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Button */}
              <Link
                href={option.href}
                className={`mt-6 block w-full rounded-full px-6 py-3.5 text-center text-sm font-semibold leading-6 transition-all duration-300 active:translate-y-0 sm:text-base ${
                  option.highlighted
                    ? "bg-blue-600 text-white hover:-translate-y-1 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-600/25"
                    : "border border-zinc-900 text-zinc-900 hover:-translate-y-1 hover:bg-zinc-900 hover:text-white"
                }`}
              >
                {option.button}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}