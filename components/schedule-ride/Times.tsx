"use client";

import { useEffect, useRef, useState } from "react";

export default function Times() {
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
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full border-b border-stone-200 bg-white font-['Space_Grotesk']"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 py-16 sm:px-8 lg:px-16 xl:px-36">
        <div
          className={`grid items-center gap-10 transition-all duration-1000 ease-out lg:grid-cols-[413px_minmax(0,1fr)] lg:gap-20 xl:gap-24 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
        >
          {/* Image */}
          <div className="group w-full overflow-hidden rounded-2xl">
            <img
              src="/images/schedule-ride/times.png"
              alt="Available ride times"
              className="h-auto w-full rounded-2xl object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>

          {/* Content */}
          <div className="flex flex-col">
            {/* Heading */}
            <h2 className="text-2xl font-bold leading-tight text-neutral-900 sm:text-3xl">
              What times are available to you
            </h2>

            {/* Description */}
            <p className="mt-5 max-w-[560px] text-base font-normal leading-6 text-gray-600">
              Selectable dates and times come from current policy for your
              pickup, destination, ride product and market capacity — not a
              fixed advance-booking window. Times are shown in the pickup&apos;s
              local time zone when it differs from your device.
            </p>

            {/* Note */}
            <div className="mt-5 flex items-start gap-2">
              <div className="relative mt-1 h-3.5 w-3.5 shrink-0">
                <div className="absolute left-[1.75px] top-[1.75px] h-2.5 w-2.5 rounded-full border border-zinc-400" />
                <div className="absolute left-[7px] top-[4px] h-1 w-px bg-zinc-400" />
              </div>

              <p className="text-xs font-normal leading-5 text-zinc-400">
                Pickup time zone will be shown next to the time picker whenever
                it differs from yours.
              </p>
            </div>

            {/* Legend */}
            <div className="mt-7 flex flex-wrap gap-2.5">
              <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold leading-5 text-blue-600 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm">
                ● Eligible times
              </span>

              <span className="rounded-full border border-stone-200 bg-stone-100 px-3 py-1.5 text-xs font-semibold leading-5 text-zinc-400 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm">
                Outside policy
              </span>

              <span className="rounded-full border border-orange-200 bg-yellow-50 px-3 py-1.5 text-xs font-semibold leading-5 text-yellow-700 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm">
                Ambiguous (DST)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}