"use client";
import Link from "next/link";

import { useEffect, useRef, useState } from "react";

export default function RiderSupport() {
  const sectionRef = useRef<HTMLElement>(null);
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
        threshold: 0.15,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`overflow-hidden bg-[#101827] px-5 pt-16 pb-16 transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:pt-20 lg:pb-20 xl:px-0 ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_570px] lg:gap-12">

          {/* LEFT CONTENT */}
          <div className="flex flex-col items-start">

            {/* EYEBROW */}
            <p className="text-xs font-semibold leading-5 tracking-tight text-orange-400">
              RIDE
            </p>

            {/* TITLE */}
            <h2 className="mt-2 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              Rider support
            </h2>

            {/* ORANGE LINE */}
            <div className="my-5 h-1 w-24 bg-orange-400 transition-all duration-500 hover:w-28" />

            {/* DESCRIPTION */}
            <p className="max-w-[500px] text-base leading-6 text-slate-300">
              Get help with a ride, fare, service, accessibility need or
              another non-emergency issue — routed to the right place,
              without a generic contact form.
            </p>

            {/* BUTTONS */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">

              <Link
              href="/get-a-ride"
                className="rounded-full bg-blue-600 px-6 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-lg"
              >
                Get a ride
              </Link>

              <Link
                href="/help-centre"
                className="rounded-full border border-white/50 px-6 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-[#101827]"
              >
                Help centre
              </Link>

            </div>

            {/* SUPPORT NOTE */}
            <div className="mt-6 w-full max-w-[520px] border-t border-blue-300/20 pt-5">

              <div className="flex items-start gap-2.5">

                {/* INFO ICON */}
                <svg
                  width="14"
                  height="16"
                  viewBox="0 0 14 16"
                  fill="none"
                  className="mt-0.5 shrink-0"
                >
                  <circle
                    cx="7"
                    cy="8"
                    r="5"
                    stroke="currentColor"
                    strokeWidth="1.28"
                    className="text-blue-300"
                  />

                  <path
                    d="M7 7v4"
                    stroke="currentColor"
                    strokeWidth="1.28"
                    strokeLinecap="round"
                    className="text-blue-300"
                  />

                  <circle
                    cx="7"
                    cy="5"
                    r=".7"
                    fill="currentColor"
                    className="text-blue-300"
                  />
                </svg>

                <p className="text-base leading-6 text-blue-300">
                  No sign-in wall — you can browse issue types and self-service
                  help without an account. Sign-in is only asked for when a
                  specific ride needs to be found.
                </p>

              </div>

            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="group w-full overflow-hidden rounded-[20px]">
            <img
              src="/images/rider-support/rider-support.png"
              alt="Rider support"
              className="h-[320px] w-full rounded-[20px] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:h-[380px] lg:h-[402px]"
            />
          </div>

        </div>
      </div>
    </section>
  );
}