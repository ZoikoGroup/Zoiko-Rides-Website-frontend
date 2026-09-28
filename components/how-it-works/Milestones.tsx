"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const milestones = [
  {
    title: "Quote current",
    description:
      "Your price and options reflect this moment. Quotes are time-limited and can expire before you confirm.",
    badge: "Can expire without a booking",
    icon: "quote",
  },
  {
    title: "Booking confirmed",
    description:
      "Your trip is booked. This alone does not mean a specific driver or vehicle has been assigned yet.",
    icon: "booking",
  },
  {
    title: "Assignment created",
    description:
      "A driver has been matched to your trip. Reassignment can still occur before pickup.",
    icon: "assignment",
  },
  {
    title: "Driver en route / arrived",
    description:
      "Your driver is heading to pickup, or has arrived. ETA is current information, not a guarantee.",
    icon: "driver",
  },
  {
    title: "Trip active",
    description:
      "You're on your way. Route and status updates appear in-app for the length of the trip.",
    icon: "active",
  },
  {
    title: "Trip completed",
    description:
      "Drop-off is done. Payment finalization, receipt and rating are separate steps that follow shortly after.",
    icon: "complete",
  },
];

function MilestoneIcon({ type }: { type: string }) {
  return (
    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-blue-600 bg-emerald-50">
      {type === "quote" && (
        <div className="relative h-3.5 w-3.5">
          <div className="absolute left-0.5 top-0.5 h-2.5 w-2.5 rounded-full border-[1.5px] border-blue-600" />
          <div className="absolute left-[7px] top-[4px] h-1 w-[1.5px] rotate-45 bg-blue-600" />
        </div>
      )}

      {type === "booking" && (
        <div className="relative h-3.5 w-3.5">
          <div className="absolute left-0.5 top-1 h-1.5 w-2.5 rounded-full border-[1.5px] border-blue-600" />
        </div>
      )}

      {type === "assignment" && (
        <div className="relative h-3.5 w-3.5">
          <div className="absolute left-[5px] top-[5px] h-1 w-1 rounded-full bg-blue-600" />
          <div className="absolute inset-[1px] rounded-full border-[1.5px] border-blue-600" />
        </div>
      )}

      {type === "driver" && (
        <div className="h-2.5 w-2.5 rounded-full border-[1.5px] border-blue-600" />
      )}

      {type === "active" && (
        <div className="relative h-3.5 w-3.5">
          <div className="absolute left-0.5 top-0.5 h-2.5 w-2.5 rounded-full border-[1.5px] border-blue-600" />
          <div className="absolute left-[4px] top-[6px] h-[1.5px] w-1.5 bg-blue-600" />
        </div>
      )}

      {type === "complete" && (
        <div className="relative h-3.5 w-3.5">
          <div className="absolute left-0.5 top-0.5 h-2.5 w-2.5 rounded-full border-[1.5px] border-blue-600" />
          <div className="absolute left-[5px] top-[6px] h-[1.5px] w-1.5 rotate-[-35deg] bg-blue-600" />
        </div>
      )}
    </div>
  );
}

export default function Milestones() {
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
        threshold: 0.12,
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
      className="w-full overflow-hidden bg-white py-20 font-['Space_Grotesk'] sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1760px] px-5 sm:px-8 lg:px-16 xl:px-36">
        {/* Heading */}
        <div
          className={`flex flex-col items-center text-center transition-all duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold uppercase leading-5 tracking-tight text-zinc-500">
            Milestones
          </p>

          <h2 className="mt-3 max-w-[600px] text-3xl font-bold leading-[1.08] tracking-tight text-zinc-900 sm:text-4xl lg:text-[46px]">
            What &quot;confirmed&quot; actually means
          </h2>

          <p className="mt-4 max-w-[726px] text-sm font-normal leading-6 text-zinc-600 sm:text-base">
            These are separate milestones, not one generic &quot;ride
            booked&quot; state. A quote can expire before you book. A booking
            can exist before a driver is assigned.
          </p>
        </div>

        {/* Main Content */}
        <div className="mt-12 grid items-start gap-12 lg:mt-16 lg:grid-cols-[minmax(0,620px)_minmax(0,1fr)] lg:gap-16">
          {/* Timeline */}
          <div className="relative">
            {/* Vertical timeline line */}
            <div
              className={`absolute left-[15px] top-4 hidden w-0.5 bg-stone-200 transition-all duration-[1400ms] ease-out sm:block ${
                visible ? "h-[calc(100%-32px)]" : "h-0"
              }`}
            />

            <div className="flex flex-col">
              {milestones.map((milestone, index) => (
                <div
                  key={milestone.title}
                  className={`group relative flex gap-5 pb-8 transition-all duration-700 ease-out last:pb-0 ${
                    visible
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-8 opacity-0"
                  }`}
                  style={{
                    transitionDelay: `${index * 120}ms`,
                  }}
                >
                  {/* Icon */}
                  <div className="relative z-10">
                    <MilestoneIcon type={milestone.icon} />
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1 pt-[-1px]">
                    <h3 className="text-base font-bold leading-6 tracking-tight text-zinc-900 transition-colors duration-300 group-hover:text-blue-600">
                      {milestone.title}
                    </h3>

                    <p className="mt-1 max-w-[520px] text-sm font-normal leading-5 text-zinc-600">
                      {milestone.description}
                    </p>

                    {milestone.badge && (
                      <span className="mt-3 inline-flex rounded-full bg-orange-100 px-3 py-1.5 text-xs font-bold leading-4 text-yellow-800">
                        {milestone.badge}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image / App Visual */}
          <div
            className={`overflow-hidden rounded-[20px] transition-all duration-1000 ease-out ${
              visible
                ? "translate-x-0 opacity-100"
                : "translate-x-10 opacity-0"
            }`}
          >
            <div className="relative mx-auto h-[480px] w-full max-w-[520px] overflow-hidden rounded-[20px] bg-stone-100 sm:h-[560px] lg:h-[632px]">
              <img
                src="/images/how-it-works/milestones.png"
                alt="Zoiko Rides milestone experience"
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>

        {/* CTA */}
        <div
          className={`mt-10 flex justify-center pt-2 transition-all delay-700 duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          <Link
            href="/get-a-ride"
            className="rounded-full bg-blue-600 px-6 py-3.5 text-base font-semibold leading-6 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-600/25 active:translate-y-0"
          >
            Get a ride
          </Link>
        </div>
      </div>
    </section>
  );
}