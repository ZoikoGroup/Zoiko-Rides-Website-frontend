"use client";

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
    badge: "bg-green-100 text-emerald-600",
    line: "bg-emerald-600",
  },
  now: {
    badge: "bg-emerald-50 text-blue-600",
    line: "bg-blue-600",
  },
  next: {
    badge: "bg-gray-200 text-zinc-500",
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
      className="w-full overflow-hidden bg-stone-100 py-16 font-['Space_Grotesk'] sm:py-20 lg:py-24"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div
          className={`
            transition-all
            duration-700
            ease-out
            ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }
          `}
        >
          <p className="text-xs font-semibold leading-5 tracking-tight text-zinc-500">
            TRIP STATUS
          </p>

          <h2 className="mt-3 max-w-2xl text-3xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-4xl">
            Calm, honest status — not a technical dashboard
          </h2>
        </div>

        {/* Status Cards */}
        <div
          className={`
            mt-9 grid w-full gap-4
            sm:grid-cols-2
            lg:grid-cols-5
          `}
        >
          {statusCards.map((card, index) => {
            const styles = stateStyles[card.state];

            return (
              <div
                key={card.title}
                className={`
                  group
                  relative
                  flex
                  min-h-[190px]
                  flex-col
                  rounded-2xl
                  border
                  border-stone-200
                  bg-white
                  px-4
                  py-4
                  transition-all
                  duration-700
                  ease-out
                  hover:-translate-y-1
                  hover:border-stone-300
                  hover:shadow-lg
                  ${
                    visible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-10 opacity-0"
                  }
                `}
                style={{
                  transitionDelay: `${150 + index * 80}ms`,
                }}
              >
                {/* Top status line */}
                <div
                  className={`
                    absolute
                    left-0
                    top-0
                    h-[3px]
                    w-full
                    rounded-t-2xl
                    ${styles.line}
                  `}
                />

                {/* Badge */}
                <div
                  className={`
                    w-fit
                    rounded-full
                    px-3.5
                    py-1.5
                    text-xs
                    font-bold
                    leading-4
                    tracking-tight
                    ${styles.badge}
                  `}
                >
                  {card.label}
                </div>

                {/* Title */}
                <h3 className="mt-3.5 text-sm font-bold leading-5 text-zinc-900">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="mt-1 text-xs leading-5 text-zinc-600">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Flight Notice */}
        <div
          className={`
            mt-5 flex w-full flex-col gap-6
            rounded-2xl border
            border-yellow-500/40
            bg-white
            px-5 py-6
            transition-all
            duration-700
            ease-out
            sm:px-8 sm:py-7
            lg:flex-row
            lg:items-center
            lg:justify-between
            ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }
          `}
          style={{
            transitionDelay: "600ms",
          }}
        >
          {/* Notice Content */}
          <div className="flex items-start gap-4">
            {/* Warning Icon */}
            <div
              className="
                flex
                h-11
                w-11
                shrink-0
                items-center
                justify-center
                rounded-xl
                bg-orange-100
              "
            >
              <svg
                viewBox="0 0 20 20"
                fill="none"
                className="h-5 w-5"
              >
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
                <circle
                  cx="10"
                  cy="13"
                  r="0.8"
                  className="fill-yellow-700"
                />
              </svg>
            </div>

            {/* Text */}
            <div>
              <h3 className="text-base font-bold leading-6 text-zinc-900">
                Your flight landed early
              </h3>

              <p className="mt-1 max-w-2xl text-sm leading-5 text-zinc-600">
                Your booking and pickup time are unchanged. Let us know
                if you&apos;d like your driver to head over now instead.
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex w-full flex-wrap gap-2.5 lg:w-auto lg:shrink-0">
            <button
              type="button"
              className="
                rounded-full
                border
                border-zinc-900
                px-5
                py-3.5
                text-sm
                font-semibold
                text-zinc-900
                transition-all
                duration-300
                hover:bg-zinc-900
                hover:text-white
                active:scale-95
              "
            >
              Change ride
            </button>

            <button
              type="button"
              className="
                rounded-full
                border
                border-zinc-900
                px-5
                py-3.5
                text-sm
                font-semibold
                text-zinc-900
                transition-all
                duration-300
                hover:bg-zinc-900
                hover:text-white
                active:scale-95
              "
            >
              Get support
            </button>

            <button
              type="button"
              className="
                rounded-full
                bg-blue-600
                px-5
                py-3.5
                text-sm
                font-semibold
                text-white
                transition-all
                duration-300
                hover:-translate-y-0.5
                hover:bg-blue-700
                hover:shadow-lg
                hover:shadow-blue-600/20
                active:scale-95
              "
            >
              Rider ready now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}