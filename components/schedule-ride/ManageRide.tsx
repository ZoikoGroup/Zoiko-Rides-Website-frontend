"use client";

import { useEffect, useRef, useState } from "react";

const actions = [
  {
    title: "Change pickup time",
    description:
      "See how this affects your current quote before confirming.",
    link: "Change ride →",
  },
  {
    title: "Cancel ride",
    description: "Preview any consequences before you cancel.",
    link: "Cancel ride →",
  },
  {
    title: "Notification issue?",
    description:
      "This card always reflects current status, independent of push, SMS or email.",
    link: "Refresh status →",
  },
];

export default function ManageRide() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full border-b border-stone-200 bg-stone-100 font-['Space_Grotesk']"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-20 xl:px-36">
        {/* Header */}
        <div
          className={`max-w-[640px] transition-all duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold uppercase tracking-tight text-blue-600">
            UPCOMING RIDE
          </p>

          <h2 className="mt-3 text-3xl font-bold leading-10 text-neutral-900 sm:text-4xl">
            Manage your scheduled ride
          </h2>

          <p className="mt-2 text-base font-normal leading-6 text-gray-600">
            Your booking reference, current status and next steps — kept
            current here even if a notification doesn&apos;t arrive.
          </p>
        </div>

        {/* Main Card */}
        <div
          className={`mt-11 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-all duration-1000 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
        >
          {/* Booking Header */}
          <div className="flex flex-col gap-4 border-b border-stone-200 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="min-w-0">
              <h3 className="text-base font-bold leading-6 text-neutral-900">
                Riverside Mall → Downtown Transit Center
              </h3>

              <p className="mt-0.5 text-xs font-normal leading-5 text-zinc-400">
                Booking ref ZK-48213 · Thu, Sep 10 · 7:40 AM (pickup-local)
              </p>
            </div>

            <div className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-sm bg-blue-600" />

              <span className="text-xs font-semibold leading-5 text-blue-600">
                Capacity protected
              </span>
            </div>
          </div>

          {/* Summary */}
          <div className="grid gap-8 px-5 py-6 sm:px-6 md:grid-cols-2 md:gap-6">
            <div>
              <h4 className="text-sm font-bold leading-4 text-neutral-900">
                Trip summary
              </h4>

              <p className="mt-2 text-sm font-normal leading-5 text-neutral-900">
                Standard · 4 seats
              </p>

              <p className="text-xs font-normal leading-5 text-zinc-400">
                Price basis: quote locked at booking
              </p>

              <div className="mt-1.5 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-sm bg-blue-600" />

                <span className="text-xs font-normal leading-4 text-zinc-400">
                  Status refreshed 2 minutes ago
                </span>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold leading-4 text-neutral-900">
                What&apos;s next
              </h4>

              <p className="mt-2 text-sm font-normal leading-5 text-neutral-900">
                Driver assignment typically follows closer to pickup.
              </p>

              <p className="text-xs font-normal leading-5 text-zinc-400">
                We&apos;ll update this card the moment that changes — no need
                to refresh.
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="grid gap-3 border-t border-stone-200 bg-stone-100 p-4 sm:grid-cols-2 lg:grid-cols-3">
            {actions.map((action, index) => (
              <div
                key={action.title}
                className={`group rounded-xl border border-stone-200 bg-white px-4 py-3 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-stone-300 hover:shadow-md ${
                  visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0"
                }`}
                style={{
                  transitionDelay: visible
                    ? `${500 + index * 120}ms`
                    : "0ms",
                }}
              >
                <h4 className="text-sm font-bold leading-5 text-neutral-900">
                  {action.title}
                </h4>

                <p className="mt-1 text-xs font-normal leading-4 text-gray-600">
                  {action.description}
                </p>

                <button
                  type="button"
                  className="mt-2 text-xs font-semibold leading-5 text-blue-600 transition-all duration-300 group-hover:translate-x-1"
                >
                  {action.link}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}