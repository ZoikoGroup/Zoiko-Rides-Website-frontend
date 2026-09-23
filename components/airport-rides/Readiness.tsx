"use client";

import { useEffect, useRef, useState } from "react";

type StatusItem = {
  title: string;
  description: string;
  type: "orange" | "blue" | "gray";
};

const flightStatus: StatusItem[] = [
  {
    title: "Scheduled",
    description: "On-time departure recorded",
    type: "orange",
  },
  {
    title: "Delayed",
    description: "New estimated arrival shown when available",
    type: "blue",
  },
  {
    title: "Landed",
    description: "Aircraft has arrived at the gate",
    type: "blue",
  },
  {
    title: "Cancelled / diverted",
    description: "Shown immediately if it happens",
    type: "blue",
  },
];

const pickupStatus: StatusItem[] = [
  {
    title: "Booking confirmed",
    description: "Your pickup time stays as booked",
    type: "orange",
  },
  {
    title: "Awaiting rider ready",
    description: "Tell us when you'd like your driver to head over",
    type: "blue",
  },
  {
    title: "Driver assigned",
    description: "Appears only once a driver is confirmed",
    type: "blue",
  },
];

function StatusDot({ type }: { type: StatusItem["type"] }) {
  if (type === "orange") {
    return (
      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.6)]" />
    );
  }
  if (type === "blue") {
    return (
      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.45)]" />
    );
  }
  return <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-zinc-500" />;
}

export default function Readiness() {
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
      className="w-full overflow-hidden bg-[#0f1424] text-white py-16 font-['Space_Grotesk'] border-t border-white/10 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div
          className={`flex flex-col items-start lg:items-center lg:text-center transition-all duration-700 ease-out ${
            visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold uppercase tracking-tight text-blue-400 sm:tracking-[0.22em] sm:text-zinc-400">
            STATUS, KEPT HONEST
          </p>

          <h2 className="mt-2 sm:mt-4 text-2xl sm:text-4xl lg:text-5xl font-bold sm:font-semibold leading-tight tracking-tight text-white">
            Landing isn&apos;t the same as ready for pickup
          </h2>

          <p className="mt-2 sm:mt-4 max-w-2xl text-xs sm:text-base leading-5 sm:leading-8 text-blue-200/80 sm:text-zinc-400 font-['Inter']">
            We track these separately on purpose — your booking time never
            changes just because a flight status did.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="mt-8 sm:mt-12 grid gap-6 lg:mt-16 lg:grid-cols-2 lg:gap-7">
          {/* Flight Status */}
          <div
            className={`rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-7 lg:p-8 transition-all duration-700 ease-out hover:border-white/20 hover:bg-white/[0.06] ${
              visible ? "translate-x-0 opacity-100" : "-translate-x-12 opacity-0"
            }`}
            style={{ transitionDelay: "150ms" }}
          >
            <div className="mb-4 sm:mb-7">
              <h3 className="text-lg font-semibold tracking-tight text-white sm:text-2xl">
                Flight status
              </h3>
              <p className="mt-1 text-xs sm:text-sm leading-5 text-zinc-400 font-['Inter']">
                ZK 214 · Riverside Intl → Downtown
              </p>
            </div>

            <div className="space-y-3 sm:space-y-4">
              {flightStatus.map((item) => (
                <div
                  key={item.title}
                  className="flex gap-3 rounded-xl p-2 -mx-2 transition-all duration-300 hover:bg-white/[0.04]"
                >
                  <StatusDot type={item.type} />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white sm:text-[15px]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm leading-5 text-zinc-400 font-['Inter']">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Booking & Pickup Readiness */}
          <div
            className={`flex flex-col gap-4 transition-all duration-700 ease-out ${
              visible ? "translate-x-0 opacity-100" : "translate-x-12 opacity-0"
            }`}
            style={{ transitionDelay: "250ms" }}
          >
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-7 lg:p-8 hover:border-white/20 hover:bg-white/[0.06] transition-all">
              <div className="mb-4 sm:mb-7">
                <h3 className="text-lg font-semibold tracking-tight text-white sm:text-2xl">
                  Booking &amp; pickup readiness
                </h3>
                <p className="mt-1 text-xs sm:text-sm leading-5 text-zinc-400 font-['Inter']">
                  Riverside Intl → Downtown Transit Center
                </p>
              </div>

              <div className="space-y-3 sm:space-y-4">
                {pickupStatus.map((item) => (
                  <div
                    key={item.title}
                    className="flex gap-3 rounded-xl p-2 -mx-2 transition-all duration-300 hover:bg-white/[0.04]"
                  >
                    <StatusDot type={item.type} />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white sm:text-[15px]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs sm:text-sm leading-5 text-zinc-400 font-['Inter']">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Warning Callout */}
            <div className="rounded-2xl border border-white/10 sm:border-amber-400/20 bg-white/[0.06] sm:bg-amber-400/[0.06] p-4 sm:p-6 transition-all">
              <div className="flex gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-amber-400/50 text-[11px] font-semibold text-amber-300">
                  !
                </span>
                <p className="text-xs sm:text-sm leading-5 sm:leading-6 text-blue-100 sm:text-amber-100/80 font-['Inter']">
                  A landed flight doesn&apos;t start a waiting clock or mark you
                  ready automatically — that&apos;s always your action.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}