"use client";

import { useEffect, useRef, useState } from "react";

export default function ComparisonWorks() {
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
        threshold: 0.15,
        rootMargin: "0px 0px -60px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-hidden"
    >
      {/* ===== DESKTOP (unchanged) ===== */}
      <div className="hidden bg-white lg:block">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:px-16 xl:px-24">
        {/* SECTION HEADER */}
        <div
          className={`flex w-full flex-col items-center gap-3 text-center transition-all duration-700 ease-out motion-reduce:transition-none ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
        >
          <div className="flex flex-col items-center gap-3.5">
            <p className="text-xs font-semibold uppercase leading-5 tracking-tight text-blue-600">
              HOW COMPARISON WORKS
            </p>

            <h2 className="text-3xl font-bold leading-10 tracking-tight text-gray-900 sm:text-4xl">
              Two modes, never mixed up.
            </h2>
          </div>

          <p
            className={`max-w-[746px] text-center text-base font-normal leading-6 text-slate-600 transition-all delay-150 duration-700 ease-out motion-reduce:transition-none ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >
            Before you enter a trip, this page explains ride families in
            general terms. Once you add pickup and destination, it switches to
            your actual eligible options — and never blurs the two.
          </p>
        </div>

        {/* COMPARISON CARD */}
        <div
          className={`w-full overflow-hidden rounded-2xl border border-slate-200 transition-all delay-200 duration-700 ease-out motion-reduce:transition-none ${
            isVisible
              ? "translate-y-0 scale-100 opacity-100"
              : "translate-y-10 scale-[0.98] opacity-0"
          }`}
        >
          {/* TABS */}
          <div className="grid w-full grid-cols-2 border-b border-slate-200">
            {/* INFORM TAB */}
            <div className="group flex min-h-[64px] cursor-default items-center justify-center border-b-[3px] border-blue-600 bg-indigo-50 px-4 py-3 text-center transition-colors duration-300 hover:bg-indigo-100">
              <span className="text-sm font-semibold leading-5 text-gray-900 transition-transform duration-300 group-hover:-translate-y-0.5">
                INFORM — before trip details
              </span>
            </div>

            {/* LIVE TAB */}
            <div className="group flex min-h-[64px] cursor-default items-center justify-center border-b-[3px] border-transparent px-4 py-3 text-center transition-colors duration-300 hover:bg-slate-50">
              <span className="text-sm font-semibold leading-5 text-slate-600 transition-transform duration-300 group-hover:-translate-y-0.5">
                LIVE — after trip details
              </span>
            </div>
          </div>

          {/* COMPARISON CONTENT */}
          <div className="grid grid-cols-1 gap-5 p-5 sm:p-8 lg:grid-cols-2 lg:gap-7">
            {/* INFORM CARD */}
            <div
              className={`group flex w-full flex-col items-start gap-1.5 rounded-xl border border-slate-200 p-5 transition-all duration-700 ease-out motion-reduce:transition-none ${
                isVisible
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-10 opacity-0"
              } hover:-translate-y-1 hover:border-slate-300 hover:shadow-md`}
              style={{
                transitionDelay: isVisible ? "500ms" : "0ms",
              }}
            >
              {/* BADGE */}
              <div className="rounded-full bg-slate-100 px-2.5 py-1 transition-colors duration-300 group-hover:bg-slate-200">
                <span className="text-xs font-semibold leading-4 text-slate-600">
                  General information
                </span>
              </div>

              {/* TITLE */}
              <h3 className="pt-1.5 text-base font-semibold leading-6 text-gray-900 transition-transform duration-300 group-hover:translate-x-0.5">
                Standard
              </h3>

              {/* DESCRIPTION */}
              <p className="text-sm font-normal leading-5 text-slate-600">
                An everyday ride that typically fits up to 4 people. Enter trip
                details to check availability, pickup timing and price.
              </p>
            </div>

            {/* LIVE CARD */}
            <div
              className={`group flex w-full flex-col items-start gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-5 transition-all duration-700 ease-out motion-reduce:transition-none ${
                isVisible
                  ? "translate-x-0 opacity-100"
                  : "translate-x-10 opacity-0"
              } hover:-translate-y-1 hover:border-slate-300 hover:bg-white hover:shadow-md`}
              style={{
                transitionDelay: isVisible ? "650ms" : "0ms",
              }}
            >
              {/* BADGE */}
              <div className="rounded-full bg-emerald-50 px-2.5 py-1 transition-transform duration-300 group-hover:scale-[1.02]">
                <span className="text-xs font-semibold leading-4 text-emerald-600">
                  ● Live for your trip
                </span>
              </div>

              {/* TITLE */}
              <h3 className="pt-1.5 text-base font-semibold leading-6 text-gray-900 transition-transform duration-300 group-hover:translate-x-0.5">
                Standard
              </h3>

              {/* DESCRIPTION */}
              <p className="text-sm font-normal leading-5 text-slate-600">
                Currently available near your pickup. Estimated pickup and
                price are based on your current trip and refresh automatically.
              </p>
            </div>
          </div>
        </div>
      </div>
      </div>

      {/* ===== MOBILE (Figma mobile frame, node 1926:1277) ===== */}
      <div className="flex flex-col gap-3 px-5 py-20 lg:hidden">
        <p className="font-['Inter'] text-[11px] font-bold text-[#2451ff]">
          HOW COMPARISON WORKS
        </p>

        <div className="flex flex-col gap-1.5">
          <h2 className="font-['Inter'] text-xl font-extrabold leading-[25.6px] tracking-[-0.2px] text-[#0f1222]">
            Two modes, never mixed up
          </h2>
          <p className="w-[324px] font-['Inter'] text-sm leading-[21.7px] text-[#5a6178]">
            Before you enter a trip, this page explains ride families in
            general terms. Once you add pickup and destination, it switches
            to your actual eligible options — and never blurs the two.
          </p>
        </div>

        <div className="flex flex-col gap-1 rounded-[14px] border border-[#e4e7f0] bg-white px-4 pt-[29px] pb-7">
          <span className="w-fit rounded-md bg-[#f6f7fb] px-2 py-1 font-['Inter'] text-[10.5px] font-bold tracking-[0.315px] text-[#5a6178]">
            INFORM — BEFORE TRIP DETAILS
          </span>
          <p className="pt-1.5 font-['Inter'] text-sm font-bold text-[#0f1222]">
            General information
          </p>
          <div className="mt-1.5 flex items-center rounded-[10px] bg-[#f6f7fb] px-3 py-2.5">
            <div className="flex w-[150px] flex-col gap-0.5">
              <span className="font-['Inter'] text-[13px] font-bold text-[#0f1222]">
                Standard
              </span>
              <span className="font-['Inter'] text-[11.5px] text-[#8a90a3]">
                Typically fits up to 4 people
              </span>
            </div>
          </div>
          <p className="pt-1.5 font-['Inter'] text-xs leading-[18px] text-[#8a90a3]">
            Enter trip details to check availability, pickup timing and
            price.
          </p>
        </div>

        <div className="flex flex-col gap-1 rounded-[14px] border border-[#e4e7f0] bg-white px-4 pt-[21px] pb-4">
          <span className="flex w-fit items-center gap-1.5 rounded-md bg-[#e4f7ee] px-2 py-1">
            <span className="size-1.5 rounded-[3px] bg-[#12875a]" />
            <span className="font-['Inter'] text-[10.5px] font-bold tracking-[0.315px] text-[#12875a]">
              LIVE — AFTER TRIP DETAILS
            </span>
          </span>
          <p className="pt-1.5 font-['Inter'] text-sm font-bold text-[#0f1222]">
            Standard
          </p>
          <div className="mt-1.5 flex items-center rounded-[10px] bg-[#f6f7fb] px-3 py-2.5">
            <div className="flex w-[265px] flex-col gap-0.5">
              <span className="font-['Inter'] text-[13px] font-bold text-[#0f1222]">
                Currently available near your pickup
              </span>
              <span className="font-['Inter'] text-[11.5px] text-[#8a90a3]">
                Estimated pickup and price refresh automatically
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}