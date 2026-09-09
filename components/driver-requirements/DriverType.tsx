"use client";

import { useEffect, useRef } from "react";

const individualFeatures = [
  "Apply with your own vehicle",
  "Manage your own account",
  "Earn 100% of trip earnings",
  "Control your schedule",
  "Direct support access",
];

const fleetFeatures = [
  "Drive through transport partner",
  "Vehicle provided by fleet",
  "Flexible earning structure",
  "Fleet support available",
  "Streamlined onboarding",
];

function FeatureList({ items }: { items: string[] }) {
  return (
    <div className="w-full">
      {items.map((item, index) => (
        <div
          key={item}
          className={`flex min-h-[48px] items-center gap-3 py-3 ${
            index !== items.length - 1 ? "border-b border-[#E1E7ED]" : ""
          }`}
        >
          <span className="shrink-0 font-inter text-base font-bold leading-6 text-[#16A34A]">
            ✓
          </span>

          <span className="font-inter text-sm font-normal leading-5 text-[#627D98]">
            {item}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function DriverType() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const elements = section.querySelectorAll(".driver-type-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -60px 0px",
      }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-16 xl:px-36"
    >
      <div className="mx-auto flex w-full max-w-[1152px] flex-col">
        {/* =========================================================
            HEADING
        ========================================================= */}
        <div className="driver-type-reveal translate-y-8 text-center opacity-0 transition-all duration-700 ease-out">
          <h2 className="font-inter text-3xl font-bold leading-tight tracking-[-0.02em] text-[#102A43] sm:text-4xl sm:leading-10">
            Individual vs Fleet Driver
          </h2>
        </div>

        {/* =========================================================
            SUBTITLE
        ========================================================= */}
        <div
          className="driver-type-reveal mt-4 translate-y-8 text-center opacity-0 transition-all duration-700 ease-out"
          style={{
            transitionDelay: "100ms",
          }}
        >
          <p className="mx-auto max-w-[800px] font-inter text-sm font-normal leading-6 text-[#627D98] sm:text-base">
            Different pathways for different needs. Both have access to the
            same earning and support features.
          </p>
        </div>

        {/* =========================================================
            CARDS
        ========================================================= */}
        <div className="mt-8 grid w-full grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* =======================================================
              INDIVIDUAL DRIVER
          ======================================================= */}
          <div
            className="driver-type-reveal group flex translate-y-10 flex-col items-center rounded-3xl border border-[#E1E7ED] bg-[#F1F5FF] px-6 py-8 opacity-0 transition-all duration-700 ease-out hover:-translate-y-2 hover:shadow-[0_16px_35px_rgba(36,93,255,0.10)] sm:px-8 sm:py-9 lg:px-10"
            style={{
              transitionDelay: "200ms",
            }}
          >
            {/* Title */}
            <h3 className="font-inter text-center text-2xl font-semibold leading-9 text-[#102A43]">
              Individual Driver
            </h3>

            {/* Features */}
            <div className="mt-5 w-full">
              <FeatureList items={individualFeatures} />
            </div>

            {/* Button */}
            <button
              type="button"
              className="mt-6 rounded-2xl bg-[#245DFF] px-8 py-4 font-inter text-base font-bold text-white shadow-[0_12px_24px_rgba(36,93,255,0.15)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#1748D1] hover:shadow-[0_16px_30px_rgba(36,93,255,0.22)] active:translate-y-0"
            >
              Start Driving Now
            </button>
          </div>

          {/* =======================================================
              FLEET DRIVER
          ======================================================= */}
          <div
            className="driver-type-reveal group flex translate-y-10 flex-col items-center rounded-3xl border border-[#E1E7ED] bg-[#F1F5FF] px-6 py-8 opacity-0 transition-all duration-700 ease-out hover:-translate-y-2 hover:shadow-[0_16px_35px_rgba(36,93,255,0.10)] sm:px-8 sm:py-9 lg:px-10"
            style={{
              transitionDelay: "300ms",
            }}
          >
            {/* Title */}
            <h3 className="font-inter text-center text-2xl font-semibold leading-9 text-[#102A43]">
              Fleet Driver
            </h3>

            {/* Features */}
            <div className="mt-5 w-full">
              <FeatureList items={fleetFeatures} />
            </div>

            {/* Button */}
            <button
              type="button"
              className="mt-6 rounded-2xl border-2 border-[#245DFF] bg-white px-8 py-[14px] font-inter text-base font-bold text-[#245DFF] transition-all duration-300 hover:-translate-y-1 hover:bg-[#245DFF] hover:text-white hover:shadow-[0_12px_24px_rgba(36,93,255,0.15)] active:translate-y-0"
            >
              Explore Fleet Partners
            </button>
          </div>
        </div>
      </div>

      {/* ===========================================================
          ANIMATION
      =========================================================== */}
      <style jsx>{`
        .font-inter {
          font-family:
            Inter,
            ui-sans-serif,
            system-ui,
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            sans-serif;
        }

        .driver-type-reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        @media (prefers-reduced-motion: reduce) {
          .driver-type-reveal,
          .driver-type-reveal.is-visible {
            opacity: 1;
            transform: none;
            transition: none !important;
          }

          .group:hover {
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}