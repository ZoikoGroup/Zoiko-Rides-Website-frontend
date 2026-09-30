"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    number: "1",
    title: "Exit through baggage claim",
    description:
      "Follow signs for Ground Transportation / Ride Share pickup.",
  },
  {
    number: "2",
    title: "Cross to the pickup curb",
    description:
      "Ride share is typically across the arrivals roadway — look for posted signage.",
  },
  {
    number: "3",
    title: "Match your driver at the curb",
    description:
      "Vehicle details appear here once a driver is assigned to your trip.",
  },
];

export default function PickupGuide() {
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
      id="pickup-guide"
      ref={sectionRef}
      className="w-full bg-white py-16 font-['Space_Grotesk'] border-t border-stone-200 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div
          className={`flex flex-col items-start gap-2 sm:gap-3 transition-all duration-700 ease-out ${
            visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold uppercase leading-5 tracking-tight text-blue-600 sm:text-zinc-500">
            PICKUP GUIDANCE
          </p>

          <h2 className="max-w-2xl text-2xl sm:text-4xl font-bold leading-tight tracking-tight text-zinc-900">
            Clear directions, not just a pin on a map
          </h2>
        </div>

        {/* Content Grid */}
        <div className="mt-8 sm:mt-12 grid items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Map / Image */}
          <div
            className={`relative h-[220px] sm:h-[380px] lg:h-[460px] w-full overflow-hidden rounded-2xl bg-zinc-200 transition-all duration-700 ease-out shadow-sm ${
              visible ? "translate-x-0 opacity-100" : "-translate-x-12 opacity-0"
            }`}
            style={{ transitionDelay: "150ms" }}
          >
            <img
              src="/images/airport-rides/airport-pickup.png"
              alt="Terminal 2 pickup area"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
            />

            {/* Current Terminal Badge */}
            <div className="absolute left-4 top-4 sm:left-5 sm:top-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-gray-900/80 px-3.5 py-1.5 backdrop-blur-sm shadow-sm">
                <span className="size-1.5 rounded-full bg-emerald-400" />
                <span className="text-xs font-bold leading-4 tracking-tight text-white">
                  Terminal 2 · Current
                </span>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div
            className={`flex flex-col gap-4 sm:gap-5 transition-all duration-700 ease-out ${
              visible ? "translate-x-0 opacity-100" : "translate-x-12 opacity-0"
            }`}
            style={{ transitionDelay: "250ms" }}
          >
            {steps.map((step) => (
              <div
                key={step.number}
                className="group flex items-start gap-3.5 sm:gap-4 rounded-xl p-2 -mx-2 transition-all duration-300 hover:bg-zinc-50"
              >
                {/* Number */}
                <div className="flex size-7 sm:size-8 shrink-0 items-center justify-center rounded-2xl sm:rounded-full bg-zinc-900 sm:bg-transparent sm:border sm:border-zinc-900 text-white sm:text-zinc-900 transition-all duration-300 sm:group-hover:bg-zinc-900 sm:group-hover:text-white shadow-sm sm:shadow-none">
                  <span className="text-center text-xs font-bold leading-5">
                    {step.number}
                  </span>
                </div>

                {/* Text */}
                <div className="min-w-0">
                  <h3 className="text-base font-bold leading-6 text-zinc-900">
                    {step.title}
                  </h3>
                  <p className="mt-0.5 text-xs sm:text-sm leading-5 text-zinc-600 font-['Inter']">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}

            {/* Notice */}
            <div className="pt-2">
              <div className="flex items-start gap-2.5 rounded-[10px] bg-orange-100 px-4 py-3 transition-all">
                <div className="mt-0.5 flex h-4 w-3 shrink-0 items-center justify-center">
                  <svg
                    viewBox="0 0 12 16"
                    fill="none"
                    className="h-4 w-3 text-yellow-800"
                  >
                    <path
                      d="M6 1.5C3.24 1.5 1 3.74 1 6.5C1 9.98 6 14.5 6 14.5C6 14.5 11 9.98 11 6.5C11 3.74 8.76 1.5 6 1.5Z"
                      stroke="currentColor"
                      strokeWidth="1.29"
                    />
                    <circle cx="6" cy="6.5" r="1.2" fill="currentColor" />
                  </svg>
                </div>
                <p className="text-xs font-semibold leading-5 text-yellow-800 font-['Inter']">
                  Pickup point changed 6 minutes ago — updated above. A map is
                  provided for reference only.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}