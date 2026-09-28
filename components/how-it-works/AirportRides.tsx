"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function AirportRides() {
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
      className="w-full bg-white px-5 py-16 font-['Space_Grotesk'] sm:px-8 sm:py-20 lg:px-16 xl:px-36"
    >
      <div
        className={`mx-auto flex w-full max-w-[1760px] flex-col overflow-hidden rounded-[20px] bg-stone-100 transition-all duration-800 ease-out lg:flex-row ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-10 opacity-0"
        }`}
      >
        {/* Image - LEFT SIDE */}
        <div
          className={`order-1 w-full overflow-hidden transition-all duration-1000 delay-200 ease-out lg:order-1 lg:w-1/2 ${
            visible
              ? "translate-x-0 opacity-100"
              : "-translate-x-10 opacity-0"
          }`}
        >
          <img
            src="/images/how-it-works/airport-rides.png"
            alt="Airport rides"
            className="h-[260px] w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03] sm:h-[320px] lg:h-full lg:min-h-[320px]"
          />
        </div>

        {/* Content - RIGHT SIDE */}
        <div className="order-2 flex w-full flex-col justify-center p-7 sm:p-10 lg:w-1/2 lg:p-10">
          <div
            className={`transition-all duration-700 delay-100 ease-out ${
              visible
                ? "translate-x-0 opacity-100"
                : "translate-x-8 opacity-0"
            }`}
          >
            <p className="text-xs font-semibold uppercase leading-5 tracking-tight text-blue-600">
              Airport rides
            </p>

            <h2 className="mt-2.5 max-w-[650px] text-2xl font-bold leading-[1.08] tracking-tight text-zinc-900 sm:text-3xl lg:text-[38px]">
              Flying somewhere? Same journey, airport context added.
            </h2>

            <p className="mt-3 max-w-[480px] text-sm font-normal leading-6 text-zinc-600 sm:text-base">
              Airport trips follow this exact lifecycle — with terminal,
              flight and timing context layered in where it&apos;s supported.
              Availability varies by airport.
            </p>

            <Link
              href="/airport-rides"
              className="mt-6 inline-block rounded-full bg-blue-600 px-6 py-3.5 text-sm font-semibold leading-6 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-600/25 active:translate-y-0 sm:text-base"
            >
              Airport rides
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}