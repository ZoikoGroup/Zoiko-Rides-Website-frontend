"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function GuestTravel() {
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
      className="w-full border-b border-yellow-200 bg-stone-100 py-14 font-['Space_Grotesk'] sm:py-16 lg:py-20"
    >
      <div className="mx-auto flex w-full max-w-[1760px] flex-col items-center gap-10 px-5 sm:px-8 lg:px-12 xl:flex-row xl:gap-14 xl:px-20 2xl:px-36">
        {/* Image */}
        <div
          className={`group order-2 h-[300px] w-full overflow-hidden rounded-[20px] transition-all duration-700 ease-out sm:h-[361px] xl:order-1 xl:h-96 xl:w-[460px] xl:shrink-0 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <img
            src="/images/business-solutions/guest-travel.png"
            alt="Guest and visitor transportation"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        {/* Content */}
        <div
          className={`order-1 flex w-full flex-1 flex-col items-start gap-3 transition-all delay-150 duration-700 ease-out xl:order-2 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          {/* Label */}
          <p className="text-xs font-semibold leading-5 tracking-tight text-gray-600">
            S2 · GUEST &amp; VISITOR TRANSPORTATION
          </p>

          {/* Heading */}
          <h2 className="max-w-[760px] text-3xl font-bold leading-10 tracking-wide text-black sm:text-4xl">
            Arrange travel for guests and visitors
          </h2>

          {/* Description */}
          <p className="max-w-[760px] text-sm leading-6 text-gray-700 sm:text-base">
            Use this starting point when your organization needs to arrange a
            ride for someone who isn&apos;t operating as a Business
            administrator or employee account user — the canonical model
            allows the passenger to travel without installing the app.
          </p>

          {/* Information box */}
          <div className="mt-1 flex w-full max-w-[535px] items-start gap-2.5 rounded-[10px] bg-gray-100 px-3.5 py-3">
            {/* Info icon */}
            <div className="mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center">
              <svg
                viewBox="0 0 16 16"
                fill="none"
                className="h-3.5 w-3.5"
                aria-hidden="true"
              >
                <circle
                  cx="8"
                  cy="8"
                  r="6"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  className="text-orange-600"
                />

                <path
                  d="M8 7.1V11"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  className="text-orange-600"
                />

                <circle
                  cx="8"
                  cy="4.8"
                  r=".7"
                  fill="currentColor"
                  className="text-orange-600"
                />
              </svg>
            </div>

            <p className="text-xs leading-5 text-orange-600">
              Exact guest communication, identity and pickup mechanics are
              shown in the approved booking flow, not invented here.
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
      </div>
    </section>
  );
}