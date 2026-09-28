"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function ScheduledTravel() {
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
      className="w-full border-b border-yellow-200 bg-white py-14 font-['Space_Grotesk'] sm:py-16 lg:py-20"
    >
      <div className="mx-auto flex w-full max-w-[1760px] flex-col items-center gap-10 px-5 sm:px-8 lg:px-12 xl:flex-row xl:gap-14 xl:px-20 2xl:px-36">
        {/* Content */}
        <div
          className={`flex w-full flex-1 flex-col items-start gap-3 transition-all duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          {/* Label */}
          <p className="text-xs font-semibold leading-5 tracking-tight text-gray-600">
            S3 · SCHEDULED &amp; RECURRING TRANSPORT
          </p>

          {/* Heading */}
          <h2 className="max-w-[520px] text-3xl font-bold leading-10 text-black sm:text-4xl">
            Plan scheduled or recurring business travel
          </h2>

          {/* Description */}
          <p className="max-w-[720px] text-sm leading-6 text-gray-700 sm:text-base">
            Use this starting point when travel needs to be planned ahead or
            repeated and your market/product/agreement supports scheduling —
            protected through capacity and fulfillment processes.
          </p>

          {/* Information Box */}
          <div className="mt-1 flex w-full max-w-[530px] items-start gap-2.5 rounded-[10px] bg-gray-100 px-3.5 py-3">
            {/* Info Icon */}
            <div className="mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center">
              <svg
                viewBox="0 0 16 16"
                fill="none"
                className="h-3.5 w-3.5 text-orange-600"
                aria-hidden="true"
              >
                <circle
                  cx="8"
                  cy="8"
                  r="6"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />

                <path
                  d="M8 7.1V11"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />

                <circle
                  cx="8"
                  cy="4.8"
                  r=".7"
                  fill="currentColor"
                />
              </svg>
            </div>

            <p className="text-xs leading-5 text-orange-600">
              &quot;Guaranteed&quot; or &quot;always available&quot; language only
              applies where a real SLA and remedy are part of your agreement.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex w-full flex-col gap-3 pt-2 sm:w-auto sm:flex-row sm:flex-wrap">
            <Link
              href="/create-business-account"
              className="rounded-full bg-blue-600 px-6 py-3.5 text-center text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg sm:text-base"
            >
              Create Business Account
            </Link>

            <Link
              href="/how-it-works"
              className="rounded-full border border-blue-900 px-6 py-3.5 text-center text-sm font-semibold text-blue-900 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-50 sm:text-base"
            >
              How it works
            </Link>
          </div>
        </div>

        {/* Image */}
        <div
          className={`group order-2 h-[300px] w-full overflow-hidden rounded-[20px] transition-all delay-150 duration-700 ease-out sm:h-[361px] xl:order-1 xl:h-96 xl:w-[460px] xl:shrink-0 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <img
            src="/images/business-solutions/scheduled-travel.png"
            alt="Scheduled and recurring business travel"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      </div>
    </section>
  );
}