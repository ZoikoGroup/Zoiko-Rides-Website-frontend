"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    number: "1",
    label: "PICKUP & DESTINATION",
    title: "Set pickup & destination",
    description:
      "Enter where you are and where you're going — on the site or in the app. This is what everything else is calculated from, including which ride types are even eligible.",
    visual: "locations",
  },
  {
    number: "2",
    label: "OPTIONS & QUOTE",
    title: "See ride options & a current quote",
    description:
      "You'll see the ride types eligible for this specific trip, each with a quote calculated for right now. Quotes reflect current conditions and aren't locked in until you confirm.",
    visual: "quotes",
  },
  {
    number: "3",
    label: "REVIEW & CONFIRM",
    title: "Review & confirm your trip",
    description:
      "Before anything is booked, you'll review the trip summary, applicable policy and payment method. Confirming here creates a booking — it's a separate step from being matched to a driver.",
    visual: "review",
  },
  {
    number: "4",
    label: "MATCHING",
    title: "Get matched to eligible supply",
    description:
      "Once your booking is confirmed, we look for eligible, available drivers for your trip. This can take a moment, and — especially for scheduled rides — matching may complete closer to your pickup time.",
    visual: "matching",
  },
  {
    number: "5",
    label: "DRIVER ASSIGNED",
    title: "Meet your driver",
    description:
      "After a driver is assigned, you'll see vehicle details and pickup info in-app. Contact stays masked, and this information only appears post-assignment — never before.",
    visual: "driver",
  },
  {
    number: "6",
    label: "ACTIVE TRIP",
    title: "Take the trip",
    description:
      "Follow your route from pickup to drop-off. Trip progress and any updates appear in-app — this page only illustrates the shape of that experience, not live data.",
    visual: "trip",
  },
  {
    number: "7",
    label: "COMPLETION",
    title: "Complete & follow up",
    description:
      "At drop-off, the trip is marked complete — payment finalization, your receipt and rating follow shortly after. If anything needs attention, support is one tap away.",
    visual: "complete",
  },
];

function StepBadge({ number }: { number: string }) {
  return (
    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold leading-4 text-white">
      {number}
    </div>
  );
}

function VisualCard({ type }: { type: string }) {
  if (type === "locations") {
    return (
      <div className="space-y-2">
        <div className="rounded-[10px] border border-stone-200 px-3.5 py-3">
          <div className="mb-1 flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full border-2 border-blue-600" />
            <span className="text-xs font-bold tracking-tight text-zinc-500">
              PICKUP
            </span>
          </div>

          <p className="text-sm font-normal leading-5 text-zinc-900">
            Sample St & 4th Ave
          </p>
        </div>

        <div className="rounded-[10px] border border-stone-200 px-3.5 py-3">
          <div className="mb-1 flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full border-2 border-blue-600" />
            <span className="text-xs font-bold tracking-tight text-zinc-500">
              DESTINATION
            </span>
          </div>

          <p className="text-sm font-normal leading-5 text-zinc-900">
            Example Transit Center
          </p>
        </div>
      </div>
    );
  }

  if (type === "quotes") {
    return (
      <div className="space-y-2">
        {["Standard", "Comfort", "XL"].map((ride) => (
          <div
            key={ride}
            className="flex items-center justify-between rounded-[10px] border border-stone-200 px-3.5 py-2.5"
          >
            <span className="text-sm font-semibold leading-5 text-zinc-900">
              {ride}
            </span>

            <span className="text-xs font-bold leading-4 tracking-tight text-zinc-500">
              SAMPLE QUOTE
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (type === "review") {
    return (
      <div>
        {[
          ["Ride type", "Standard"],
          ["Payment", "Default method"],
          ["Policy", "Reviewed"],
        ].map(([key, value], index) => (
          <div
            key={key}
            className={`flex justify-between py-2 ${
              index !== 2 ? "border-b border-stone-200" : ""
            }`}
          >
            <span className="text-xs font-normal leading-5 text-zinc-600">
              {key}
            </span>

            <span className="text-xs font-bold leading-5 text-zinc-900">
              {value}
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (type === "matching") {
    return (
      <div className="flex flex-col items-center justify-center py-4">
        <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-neutral-300">
          <div className="h-3.5 w-3.5 animate-pulse rounded-md bg-blue-600" />
        </div>

        <p className="mt-3 text-center text-xs font-normal leading-5 text-zinc-500">
          Matching to available supply — illustrative only
        </p>
      </div>
    );
  }

  if (type === "driver") {
    return (
      <div className="flex items-center gap-3 rounded-[10px] border border-stone-200 px-3.5 py-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-sm font-bold text-blue-600">
          D
        </div>

        <div>
          <p className="text-sm font-semibold leading-5 text-zinc-900">
            Driver — assigned
          </p>

          <p className="text-xs font-normal leading-4 text-zinc-500">
            Vehicle details shown after assignment
          </p>
        </div>
      </div>
    );
  }

  if (type === "trip") {
    return (
      <div>
        <div className="h-1.5 overflow-hidden rounded-sm bg-gray-200">
          <div className="h-full w-[58%] rounded-sm bg-blue-600 transition-all duration-1000" />
        </div>

        <div className="mt-2 flex justify-between text-[10px] font-normal leading-4 text-zinc-500 sm:text-xs">
          <span>PICKUP</span>
          <span>EN ROUTE</span>
          <span>DROP-OFF</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="rounded-[10px] border border-stone-200 px-3.5 py-3 font-mono text-xs leading-5 text-zinc-900">
        TRIP — COMPLETE
        <br />
        RECEIPT: PENDING FINALIZATION
        <br />
        RATE THIS TRIP
      </div>

      <div className="mt-2.5 flex gap-1 text-lg leading-none">
        <span className="text-yellow-500">★</span>
        <span className="text-yellow-500">★</span>
        <span className="text-yellow-500">★</span>
        <span className="text-stone-200">★</span>
        <span className="text-stone-200">★</span>
      </div>
    </div>
  );
}

export default function Lifecycle() {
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
        threshold: 0.1,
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
        {/* Header */}
        <div
          className={`transition-all duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold uppercase leading-5 tracking-tight text-zinc-500">
            The full lifecycle
          </p>

          <h2 className="mt-3.5 max-w-[600px] text-3xl font-bold leading-[1.08] tracking-tight text-zinc-900 sm:text-4xl lg:text-[46px]">
            What actually happens at each step
          </h2>
        </div>

        {/* Steps */}
        <div className="mt-12 sm:mt-16">
          {steps.map((step, index) => {
            const textFirst = index % 2 === 0;

            return (
              <div
                key={step.number}
                className={`border-b border-stone-200 py-10 sm:py-14 ${
                  index === steps.length - 1 ? "border-b-0 pb-0" : ""
                }`}
              >
                <div
                  className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${
                    !textFirst ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  {/* Text */}
                  <div
                    className={`transition-all duration-700 ease-out ${
                      visible
                        ? "translate-x-0 opacity-100"
                        : textFirst
                          ? "-translate-x-10 opacity-0"
                          : "translate-x-10 opacity-0"
                    }`}
                    style={{
                      transitionDelay: `${index * 100}ms`,
                    }}
                  >
                    <div className="flex items-center gap-2.5">
                      <StepBadge number={step.number} />

                      <span className="text-xs font-bold leading-5 tracking-tight text-zinc-500">
                        {step.label}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-bold leading-8 tracking-tight text-zinc-900 sm:text-2xl">
                      {step.title}
                    </h3>

                    <p className="mt-2 max-w-[480px] text-sm font-normal leading-6 text-zinc-600 sm:text-base">
                      {step.description}
                    </p>
                  </div>

                  {/* Visual */}
                  <div
                    className={`rounded-[20px] border border-stone-200 bg-white px-5 py-8 shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition-all duration-700 ease-out sm:px-6 sm:py-10 ${
                      visible
                        ? "translate-y-0 opacity-100"
                        : "translate-y-10 opacity-0"
                    }`}
                    style={{
                      transitionDelay: `${index * 120 + 150}ms`,
                    }}
                  >
                    <VisualCard type={step.visual} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}