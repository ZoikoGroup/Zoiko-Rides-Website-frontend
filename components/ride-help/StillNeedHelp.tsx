"use client";

import { useEffect, useRef, useState } from "react";

export default function StillNeedHelp() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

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

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#0B1730] py-16 sm:py-20 lg:py-24"
    >
      {/* Background Image */}
      <img
        src="/images/rider-support/bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      {/* Optional dark overlay for readability */}
      <div className="pointer-events-none absolute inset-0 bg-[#0B1730]/20" />

      {/* Content */}
      <div
        className={`relative z-10 mx-auto flex w-full max-w-[1760px] flex-col items-center px-5 text-center transition-all duration-700 ease-out sm:px-8 lg:px-16 xl:px-36 ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-8 opacity-0"
        }`}
      >
        {/* Heading */}
        <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
          Still need a hand?
        </h2>

        {/* Buttons */}
        <div
          className={`flex w-full max-w-[640px] flex-col items-stretch justify-center gap-3.5 pt-4 transition-all duration-700 ease-out sm:flex-row sm:items-center ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
          style={{
            transitionDelay: "150ms",
          }}
        >
          {/* Support */}
          <button
            type="button"
            className="rounded-full bg-[#2563EB] px-6 py-3.5 text-base font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#1D4ED8] hover:shadow-[0_12px_30px_-12px_rgba(37,99,235,0.9)]"
          >
            Support
          </button>

          {/* Business sign in */}
          <button
            type="button"
            className="rounded-full border border-white/50 px-6 py-3.5 text-base font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white/10 hover:shadow-[0_12px_30px_-12px_rgba(255,255,255,0.35)]"
          >
            Business sign in
          </button>
        </div>

        {/* Account Link */}
        <button
          type="button"
          className="pt-5 text-sm font-normal leading-5 text-[#CBD5E1] transition-colors duration-300 hover:text-white"
        >
          New to Zoiko for Business?{" "}
          <span className="font-medium underline underline-offset-2">
            Create Business Account
          </span>
        </button>
      </div>
    </section>
  );
}