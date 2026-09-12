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
      className="w-full bg-white px-5 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14"
    >
      {/* IMAGE CARD */}
      <div className="relative mx-auto h-[300px] w-full max-w-[1080px] overflow-hidden rounded-[16px] sm:h-[314px]">

        {/* Background Image */}
        <img
          src="/images/rider-support/bg.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
        />

        {/* Very Light Dark Overlay */}
        <div
          className="pointer-events-none absolute inset-0 z-10 bg-[#0B1220]/20"
          aria-hidden="true"
        />

        {/* Content */}
        <div className="relative z-20 flex h-full flex-col items-center justify-center px-5 text-center">

          {/* Heading */}
          <div
            className={`transition-all duration-700 ease-out ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[32px]">
              Still need a hand?
            </h2>
          </div>

          {/* Buttons */}
          <div
            className={`mt-4 flex flex-col items-center justify-center gap-2.5 transition-all duration-700 ease-out sm:flex-row ${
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
              className="rounded-full bg-[#2563EB] px-6 py-3 font-['Inter'] text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-lg"
            >
              Support
            </button>

            {/* Business sign in */}
            <button
              type="button"
              className="rounded-full border border-white/50 px-6 py-3 font-['Inter'] text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
            >
              Business sign in
            </button>
          </div>

          {/* Account Link */}
          <button
            type="button"
            className="mt-4 font-['Inter'] text-xs font-normal leading-5 text-[#CBD5E1] transition-colors duration-300 hover:text-white sm:text-sm"
          >
            New to Zoiko for Business?{" "}
            <span className="font-medium underline underline-offset-2">
              Create Business Account
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}