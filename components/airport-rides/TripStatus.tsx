"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type StatusCard = {
  label: string;
  title: string;
  description: string;
  state: "done" | "now" | "next";
};

const statusCards: StatusCard[] = [
  {
    label: "Done",
    title: "Booking confirmed",
    description: "Your trip details are locked in.",
    state: "done",
  },
  {
    label: "Done",
    title: "Capacity reserved",
    description: "A vehicle slot is held for your trip.",
    state: "done",
  },
  {
    label: "Now",
    title: "Supply confirmed",
    description: "Matching you with an available driver.",
    state: "now",
  },
  {
    label: "Next",
    title: "Driver preassigned",
    description: "Shown before final confirmation.",
    state: "next",
  },
  {
    label: "Next",
    title: "Driver confirmed",
    description: "Name, vehicle and contact appear here.",
    state: "next",
  },
];

const stateStyles = {
  done: {
    badge: "bg-emerald-50 text-emerald-600 border border-emerald-200/50",
    line: "bg-emerald-600",
  },
  now: {
    badge: "bg-blue-600 text-white",
    line: "bg-blue-600",
  },
  next: {
    badge: "bg-stone-200 text-zinc-600",
    line: "bg-stone-300",
  },
};

export default function TripStatus() {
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
      { threshold: 0.12 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-hidden bg-stone-100 py-16 font-['Space_Grotesk'] border-t border-stone-200 sm:py-20 lg:py-24"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div
          className={`transition-all duration-700 ease-out ${
            visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold leading-5 tracking-tight text-blue-600 sm:text-zinc-500 uppercase">
            TRIP STATUS
          </p>

          <h2 className="mt-2 sm:mt-3 max-w-2xl text-2xl sm:text-4xl font-bold leading-tight tracking-tight text-zinc-900">
            Calm, honest status — not a technical dashboard
          </h2>
        </div>

        {/* Mobile View Timeline (< sm) */}
        <div className="mt-6 flex flex-col sm:hidden w-full">
          {statusCards.map((item, index) => (
            <div key={item.title} className="flex items-start gap-3.5">
              <div className="flex flex-col items-center self-stretch">
                <div
                  className={`size-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                    item.state === "done"
                      ? "bg-emerald-500 text-white"
                      : item.state === "now"
                      ? "bg-blue-600 text-white"
                      : "bg-stone-200 text-zinc-500"
                  }`}
                >
                  {item.state === "done" ? "✓" : item.state === "now" ? "●" : "·"}
                </div>
                {index < statusCards.length - 1 && (
                  <div
                    className={`w-0.5 flex-1 min-h-6 my-1 ${
                      item.state === "done" ? "bg-emerald-500" : "bg-stone-300"
                    }`}
                  />
                )}
              </div>

              <div className="flex flex-col pb-5 gap-0.5">
                <span
                  className={`text-xs font-bold uppercase tracking-tight ${
                    item.state === "done"
                      ? "text-emerald-600"
                      : item.state === "now"
                      ? "text-blue-600"
                      : "text-zinc-500"
                  }`}
                >
                  {item.label}
                </span>
                <h3 className="text-sm font-semibold text-zinc-900">
                  {item.title}
                </h3>
                <p className="text-xs text-zinc-600 font-['Inter'] leading-4">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Status Cards Grid (sm and above) */}
        <div className="mt-9 hidden sm:grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {statusCards.map((card, index) => {
            const styles = stateStyles[card.state];

            return (
              <div
                key={card.title}
                className={`group relative flex min-h-[190px] flex-col rounded-2xl border border-stone-200 bg-white px-4 py-4 transition-all duration-700 ease-out hover:-translate-y-1 hover:border-stone-300 hover:shadow-lg ${
                  visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
                }`}
                style={{
                  transitionDelay: `${150 + index * 80}ms`,
                }}
              >
                {/* Top status line */}
                <div
                  className={`absolute left-0 top-0 h-[3px] w-full rounded-t-2xl ${styles.line}`}
                />

                {/* Badge */}
                <div
                  className={`w-fit rounded-full px-3.5 py-1.5 text-xs font-bold leading-4 tracking-tight ${styles.badge}`}
                >
                  {card.label}
                </div>

                {/* Title */}
                <h3 className="mt-3.5 text-sm font-bold leading-5 text-zinc-900">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="mt-1 text-xs leading-5 text-zinc-600 font-['Inter']">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Flight Landed Early Notice Banner */}
        <div
          className={`mt-6 flex w-full flex-col gap-5 rounded-2xl border border-emerald-300/60 bg-emerald-50 sm:border-yellow-500/40 sm:bg-white p-4 sm:px-8 sm:py-7 transition-all duration-700 ease-out lg:flex-row lg:items-center lg:justify-between shadow-sm ${
            visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
          style={{ transitionDelay: "400ms" }}
        >
          {/* Notice Content */}
          <div className="flex items-start gap-4">
            <div className="hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-100">
              <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5">
                <path
                  d="M10 2.5L17.2 16H2.8L10 2.5Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                  className="text-yellow-700"
                />
                <path
                  d="M10 7V10.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  className="text-yellow-700"
                />
                <circle cx="10" cy="13" r="0.8" className="fill-yellow-700" />
              </svg>
            </div>

            <div>
              <h3 className="text-sm sm:text-base font-bold leading-6 text-emerald-900 sm:text-zinc-900">
                Your flight landed early
              </h3>
              <p className="mt-1 max-w-2xl text-xs sm:text-sm leading-5 text-emerald-800 sm:text-zinc-600 font-['Inter']">
                Your booking and pickup time are unchanged. Let us know if
                you&apos;d like your driver to head over now instead.
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex w-full flex-col sm:flex-row flex-wrap gap-2.5 lg:w-auto lg:shrink-0">
            <div className="flex gap-2.5 w-full sm:w-auto">
              <Link
                href="#ride-options"
                className="flex-1 sm:flex-initial rounded-full border border-stone-200 sm:border-zinc-900 bg-white px-5 py-2.5 sm:py-3.5 text-center text-xs sm:text-sm font-semibold text-zinc-900 transition-all duration-300 hover:bg-zinc-900 hover:text-white"
              >
                Change ride
              </Link>

              <Link
                href="/rider-support"
                className="flex-1 sm:flex-initial rounded-full border border-stone-200 sm:border-zinc-900 bg-white px-5 py-2.5 sm:py-3.5 text-center text-xs sm:text-sm font-semibold text-zinc-900 transition-all duration-300 hover:bg-zinc-900 hover:text-white"
              >
                Get support
              </Link>
            </div>

            <button
              type="button"
              className="w-full sm:w-auto rounded-full bg-blue-600 px-5 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-blue-700"
            >
              Rider ready now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}