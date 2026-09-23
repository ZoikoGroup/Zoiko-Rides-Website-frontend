"use client";

import { useEffect, useRef, useState } from "react";

type StatusItem = {
  title: string;
  description: string;
  type: "green" | "blue" | "gray";
};

const flightStatus: StatusItem[] = [
  {
    title: "Scheduled",
    description: "On-time departure recorded",
    type: "green",
  },
  {
    title: "Delayed",
    description: "New estimated arrival shown when available",
    type: "green",
  },
  {
    title: "Landed",
    description: "Aircraft has arrived at the gate",
    type: "blue",
  },
  {
    title: "Cancelled / diverted",
    description: "Shown immediately if it happens",
    type: "gray",
  },
];

const pickupStatus: StatusItem[] = [
  {
    title: "Booking confirmed",
    description: "Your pickup time stays as booked",
    type: "green",
  },
  {
    title: "Awaiting rider ready",
    description:
      "Tell us when you'd like your driver to head over",
    type: "blue",
  },
  {
    title: "Driver assigned",
    description: "Appears only once a driver is confirmed",
    type: "gray",
  },
];

function StatusDot({ type }: { type: StatusItem["type"] }) {
  const styles = {
    green: "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.45)]",
    blue: "bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.45)]",
    gray: "bg-zinc-500",
  };

  return (
    <span
      className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${styles[type]}`}
    />
  );
}

function StatusCard({
  title,
  route,
  items,
}: {
  title: string;
  route: string;
  items: StatusItem[];
}) {
  return (
    <div
      className="
        group
        rounded-2xl
        border border-white/10
        bg-white/[0.04]
        p-6
        transition-all
        duration-500
        hover:-translate-y-1
        hover:border-white/20
        hover:bg-white/[0.06]
        hover:shadow-2xl
        sm:p-7
        lg:p-8
      "
    >
      <div className="mb-7">
        <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
          {title}
        </h3>

        <p className="mt-2 text-sm leading-6 text-zinc-400">
          {route}
        </p>
      </div>

      <div className="space-y-5">
        {items.map((item, index) => (
          <div
            key={item.title}
            className="
              flex
              gap-3
              rounded-xl
              p-2
              -mx-2
              transition-all
              duration-300
              hover:bg-white/[0.04]
            "
            style={{
              transitionDelay: `${index * 40}ms`,
            }}
          >
            <StatusDot type={item.type} />

            <div className="min-w-0">
              <p className="text-sm font-medium text-white sm:text-[15px]">
                {item.title}
              </p>

              <p className="mt-1 text-sm leading-6 text-zinc-400">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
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
      className="w-full overflow-hidden bg-gray-900 py-20 font-['Space_Grotesk'] sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div
          className={`
            mx-auto
            max-w-3xl
            text-center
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
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400 sm:text-sm">
            STATUS, KEPT HONEST
          </p>

          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Landing isn&apos;t the same as ready for pickup
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base sm:leading-8">
            We track these separately on purpose — your booking time
            never changes just because a flight status did.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-2 lg:gap-7">
          {/* Flight Status */}
          <div
            className={`
              transition-all
              duration-700
              ease-out
              ${
                visible
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-12 opacity-0"
              }
            `}
            style={{
              transitionDelay: "150ms",
            }}
          >
            <StatusCard
              title="Flight status"
              route="ZK 214 · Riverside Intl → Downtown"
              items={flightStatus}
            />
          </div>

          {/* Booking & Pickup Readiness */}
          <div
            className={`
              transition-all
              duration-700
              ease-out
              ${
                visible
                  ? "translate-x-0 opacity-100"
                  : "translate-x-12 opacity-0"
              }
            `}
            style={{
              transitionDelay: "250ms",
            }}
          >
            <StatusCard
              title="Booking & pickup readiness"
              route="Riverside Intl → Downtown Transit Center"
              items={pickupStatus}
            />

            {/* Warning */}
            <div
              className="
                mt-4
                rounded-2xl
                border
                border-amber-400/20
                bg-amber-400/[0.06]
                p-5
                transition-all
                duration-300
                hover:border-amber-400/30
                hover:bg-amber-400/[0.08]
                sm:p-6
              "
            >
              <div className="flex gap-3">
                <span
                  className="
                    mt-0.5
                    flex
                    h-5
                    w-5
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-amber-400/50
                    text-[11px]
                    font-semibold
                    text-amber-300
                  "
                >
                  !
                </span>

                <p className="text-sm leading-6 text-amber-100/80">
                  A landed flight doesn&apos;t start a waiting clock or
                  mark you ready automatically — that&apos;s always your
                  action.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}