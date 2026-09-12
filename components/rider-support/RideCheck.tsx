"use client";

import { useEffect, useRef, useState } from "react";

export default function RideCheck() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(section);
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -60px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-transparent font-['Space_Grotesk']"
    >
      {/* =====================================================
          BACKGROUND IMAGE
      ===================================================== */}
      <img
        src="/images/rider-support/bg1.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 z-0 h-full w-full object-cover"
      />

      {/* =====================================================
          CONTENT
      ===================================================== */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1760px] flex-col justify-center gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:px-16 lg:py-20 xl:px-36">
        {/* Heading */}
        <div
          className={`flex w-full flex-col items-start gap-3 transition-all duration-700 ease-out ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold leading-5 tracking-tight text-white/70">
            A QUICK CHECK
          </p>

          <h2 className="max-w-[560px] text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[40px] lg:leading-[48px]">
            Does this relate to a specific ride?
          </h2>

          <p className="max-w-[620px] font-['Inter'] text-sm font-normal leading-6 text-white/75 sm:text-base">
            We only ask this when it actually matters — if not, we won&apos;t
            force you to sign in.
          </p>
        </div>

        {/* Options */}
        <div className="grid w-full grid-cols-1 gap-5 lg:grid-cols-2">
          {/* =====================================================
              YES CARD
          ===================================================== */}
          <div
            className={`group relative flex w-full flex-col items-start gap-2 overflow-hidden rounded-[20px] border border-[#F5A623]/80 bg-transparent p-6 transition-all duration-700 ease-out hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(245,166,35,0.12)] sm:p-7 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
            style={{
              transitionDelay: isVisible ? "150ms" : "0ms",
            }}
          >
            <div className="relative z-10 flex w-full flex-col items-start">
              <h3 className="text-lg font-bold leading-6 text-white transition-colors duration-300 group-hover:text-[#F5A623] sm:text-xl">
                Yes, about a specific ride
              </h3>
            </div>

            <div className="relative z-10 w-full pb-2">
              <p className="font-['Inter'] text-sm font-normal leading-5 text-white/70">
                We can securely find the ride so you don&apos;t have to
                re-enter details — signing in is optional but helps us help
                you faster.
              </p>
            </div>

            <button
              type="button"
              className="relative z-10 w-full rounded-full bg-[#2457FF] px-6 py-3.5 text-center text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#3465FF] hover:shadow-[0_8px_20px_rgba(36,87,255,0.25)] active:translate-y-0 sm:text-base"
            >
              Sign in securely
            </button>
          </div>

          {/* =====================================================
              NO CARD
          ===================================================== */}
          <div
            className={`group flex w-full flex-col items-start gap-1.5 rounded-[20px] border border-white/20 bg-transparent p-6 transition-all duration-700 ease-out hover:-translate-y-1 hover:border-white/35 hover:shadow-[0_16px_40px_rgba(0,0,0,0.25)] sm:p-7 lg:pb-12 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
            style={{
              transitionDelay: isVisible ? "250ms" : "0ms",
            }}
          >
            <div className="flex w-full flex-col items-start">
              <h3 className="text-lg font-bold leading-6 text-white transition-colors duration-300 group-hover:text-[#F5A623] sm:text-xl">
                No, a general question
              </h3>
            </div>

            <div className="w-full pb-2">
              <p className="font-['Inter'] text-sm font-normal leading-5 text-white/70">
                No sign-in needed — we&apos;ll take you straight to the
                relevant guidance.
              </p>
            </div>

            <button
              type="button"
              className="w-full rounded-full border border-white/25 px-6 py-3.5 text-center text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F5A623] hover:bg-white/5 hover:text-[#F5A623] active:translate-y-0 sm:text-base"
            >
              Continue without signing in
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}