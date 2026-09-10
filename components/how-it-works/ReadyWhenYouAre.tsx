"use client";

import { useEffect, useRef, useState } from "react";

export default function ReadyWhenYouAre() {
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
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#080C12]"
    >
      {/* Background Image */}
      <img
        src="/images/how-it-works/ready-when-you-are.png"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative mx-auto flex min-h-[420px] w-full max-w-[1760px] flex-col items-center justify-center px-5 py-20 text-center sm:px-8 lg:min-h-[480px] lg:px-16 xl:px-36">
        {/* Heading */}
        <h2
          className={`text-3xl font-bold leading-tight text-white transition-all duration-700 sm:text-4xl sm:leading-10 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          Ready when you are
        </h2>

        {/* Description */}
        <p
          className={`mt-3 max-w-[650px] text-sm font-normal leading-6 text-gray-300 transition-all delay-100 duration-700 sm:text-base ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          Request a ride now, or set one up ahead of time — the choice is
          yours.
        </p>

        {/* Buttons */}
        <div
          className={`mt-6 flex w-full max-w-[590px] flex-wrap justify-center gap-3.5 transition-all delay-200 duration-700 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          {/* Get a ride */}
          <a
            href="/get-a-ride"
            className="flex min-w-[128px] items-center justify-center rounded-full bg-blue-600 px-6 py-3.5 text-center text-base font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-600/25"
          >
            Get a ride
          </a>

          {/* Schedule a ride */}
          <a
            href="/schedule-a-ride"
            className="flex min-w-[224px] items-center justify-center rounded-full border border-white/50 px-6 py-3.5 text-center text-base font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white/10"
          >
            Schedule a ride
          </a>
        </div>

        {/* Download */}
        <a
          href="/download-app"
          className={`mt-7 text-sm font-normal leading-5 text-slate-300 underline-offset-4 transition-all delay-300 duration-700 hover:text-white hover:underline ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          Download the app
        </a>
      </div>
    </section>
  );
}