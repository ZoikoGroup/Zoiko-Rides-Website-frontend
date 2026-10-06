"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function Ready() {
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
      className={`px-5 py-16 font-['Space_Grotesk'] transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-20 xl:px-0 ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-10 opacity-0"
      }`}
    >
      <div className="relative mx-auto flex w-full max-w-[1070px] flex-col items-center gap-3.5 overflow-hidden rounded-3xl px-6 py-16 text-center sm:px-10 lg:px-16 lg:py-20">
        {/* BACKGROUND IMAGE */}
        <img
          src="/images/rides-fare-quote-guide/bg1.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
        />

        {/* DARK BLUE OVERLAY */}
        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-[#101827]/45"
          aria-hidden="true"
        />

        {/* CONTENT */}
        <div className="relative z-10 flex flex-col items-center gap-3.5">
          {/* TITLE */}
          <h2 className="text-3xl font-bold leading-10 tracking-tight text-white sm:text-4xl">
            Ready to see your real quote?
          </h2>

          {/* DESCRIPTION */}
          <p className="max-w-[480px] text-sm font-normal leading-6 text-slate-300 sm:text-base">
            Enter a trip to get a live, current price — never an estimate
            from this page.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-5">
            <Link
              href="/get-a-ride"
              className="rounded-full border border-blue-600 bg-blue-600 px-5 py-2.5 text-sm font-bold leading-6 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-lg"
            >
              Get a ride
            </Link>

            <Link
              href="/rider-support"
              className="rounded-full border border-white/40 px-5 py-2.5 text-sm font-bold leading-6 text-white transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white/10 hover:shadow-lg"
            >
              Rider support
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}