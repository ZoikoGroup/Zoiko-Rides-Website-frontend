"use client";

import { useEffect, useRef, useState } from "react";

const promises = [
  {
    icon: "$",
    title: "Price currentness",
    description:
      "Every price comes from a live, versioned quote with a visible expiry.",
  },
  {
    icon: "▤",
    title: "Capability evidence",
    description:
      "Seats, luggage and accessibility figures are approved data, not imagery.",
  },
  {
    icon: "◔",
    title: "Availability & ETA",
    description:
      "Estimated pickup timing is labeled estimated and only shown when current.",
  },
  {
    icon: "✓",
    title: "Safety & service quality",
    description:
      "Driver verification, live trip sharing and 24/7 in-app support on every ride.",
  },
];

const processSteps = [
  "Web",
  "Approved handoff",
  "Revalidation",
  "Continuation",
];

export default function TrustContinuity() {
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
      className="w-full overflow-hidden font-['Space_Grotesk']"
    >
      {/* ===== DESKTOP (unchanged) ===== */}
      <div className="hidden bg-gray-900 py-16 sm:py-20 lg:block lg:py-24">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-5 sm:px-8 lg:px-16 xl:px-24">
        {/* HEADER */}
        <div
          className={`flex w-full flex-col gap-5 transition-all duration-700 ease-out motion-reduce:transition-none lg:flex-row lg:items-end lg:justify-between ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-3.5">
            <p className="text-xs font-semibold uppercase leading-5 tracking-tight text-blue-600">
              TRUST &amp; CONTINUITY
            </p>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              What we can promise, plainly.
            </h2>
          </div>

          <p
            className={`max-w-[460px] text-sm font-normal leading-6 text-slate-400 transition-all delay-150 duration-700 ease-out motion-reduce:transition-none sm:text-base ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >
            Only what&apos;s confirmed by current data — nothing implied.
          </p>
        </div>

        {/* PROMISE CARDS */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map((promise, index) => (
            <div
              key={promise.title}
              className={`group flex min-h-[220px] flex-col rounded-2xl border border-white/10 bg-slate-900 p-5 transition-all duration-700 ease-out motion-reduce:transition-none ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-12 opacity-0"
              } hover:-translate-y-2 hover:border-white/20 hover:bg-slate-800 hover:shadow-xl`}
              style={{
                transitionDelay: isVisible
                  ? `${300 + index * 120}ms`
                  : "0ms",
              }}
            >
              {/* ICON */}
              <div className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-indigo-300/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-indigo-300/30">
                <span className="text-base font-normal leading-6 text-white">
                  {promise.icon}
                </span>
              </div>

              {/* CONTENT */}
              <div className="mt-5 flex flex-col gap-2">
                <h3 className="text-base font-bold leading-6 text-white transition-transform duration-300 group-hover:translate-x-0.5">
                  {promise.title}
                </h3>

                <p className="text-xs font-normal leading-5 text-slate-300">
                  {promise.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* PROCESS FLOW */}
        <div
          className={`flex flex-wrap items-center gap-y-2 border-t border-white/10 pt-8 transition-all duration-700 ease-out motion-reduce:transition-none ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
          style={{
            transitionDelay: isVisible ? "850ms" : "0ms",
          }}
        >
          {processSteps.map((step, index) => (
            <div
              key={step}
              className={`flex items-center transition-all duration-500 ease-out motion-reduce:transition-none ${
                isVisible
                  ? "translate-x-0 opacity-100"
                  : "translate-x-5 opacity-0"
              }`}
              style={{
                transitionDelay: isVisible
                  ? `${950 + index * 120}ms`
                  : "0ms",
              }}
            >
              {/* STEP */}
              <div className="py-2.5 pr-3 sm:pr-4">
                <div className="group/step rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/15">
                  <span className="text-xs font-semibold leading-5 text-white">
                    {step}
                  </span>
                </div>
              </div>

              {/* ARROW */}
              {index < processSteps.length - 1 && (
                <span
                  className={`px-1 text-base font-normal leading-6 text-slate-400 transition-all duration-500 sm:px-2 ${
                    isVisible ? "opacity-100" : "opacity-0"
                  }`}
                >
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
      </div>

      {/* ===== MOBILE (Figma mobile frame, node 1926:1652) ===== */}
      <div className="flex flex-col gap-3 border-t border-[#eef0f6] bg-[#0a0e1e] px-5 py-20 lg:hidden">
        <p className="font-['Inter'] text-[11px] font-bold text-[#7c97ff]">
          TRUST &amp; CONTINUITY
        </p>

        <div className="flex flex-col gap-1.75">
          <h2 className="font-['Inter'] text-xl font-extrabold leading-[25.6px] tracking-[-0.2px] text-white">
            What we can promise, plainly.
          </h2>
          <p className="font-['Inter'] text-sm leading-[21.7px] text-[#c7cbe0]">
            Only what&apos;s confirmed by current data — nothing implied.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2.5">
          {promises.map((promise) => (
            <div
              key={promise.title}
              className="flex flex-col gap-1.25 rounded-[14px] border border-[#262e4a] bg-[#141a30] p-3.5"
            >
              <span className="flex size-8 items-center justify-center rounded-[9px] bg-[#1e2748] font-['Inter'] text-[15px] font-extrabold text-[#8fa4ff]">
                {promise.icon}
              </span>
              <p className="pt-1.5 font-['Inter'] text-[13px] font-bold text-white">
                {promise.title}
              </p>
              <p className="font-['Inter'] text-[11.5px] leading-[16.68px] text-[#c7cbe0]">
                {promise.description}
              </p>
            </div>
          ))}
        </div>

        <p className="flex flex-wrap items-center gap-1.5 pt-3 font-['Inter'] text-[11px]">
          <span className="font-black text-[#c7cbe0]">Web</span>
          <span className="font-semibold text-[#8b93b4]">
            → Approved handoff → Revalidation →
          </span>
          <span className="font-black text-[#c7cbe0]">Continuation</span>
        </p>
      </div>
    </section>
  );
}