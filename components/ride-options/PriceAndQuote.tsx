"use client";

import { useEffect, useRef, useState } from "react";

export default function PriceAndQuote() {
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
      className="w-full overflow-hidden font-['Space_Grotesk']"
    >
      {/* ===== DESKTOP (unchanged) ===== */}
      <div className="hidden bg-white py-16 sm:py-20 lg:block lg:py-24">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-5 sm:px-8 md:grid-cols-2 md:gap-12 lg:gap-16 lg:px-16 xl:px-24">
        {/* LEFT COLUMN */}
        <div
          className={`flex w-full flex-col items-start gap-3 transition-all duration-700 ease-out motion-reduce:transition-none ${
            isVisible
              ? "translate-x-0 opacity-100"
              : "-translate-x-12 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold uppercase leading-5 tracking-tight text-blue-600">
            PRICE &amp; QUOTE
          </p>

          <h2 className="pt-px text-3xl font-bold leading-10 tracking-tight text-gray-900 sm:text-4xl">
            What you see is what&apos;s current.
          </h2>

          <p
            className={`max-w-[520px] text-base font-normal leading-6 text-slate-600 transition-all delay-150 duration-700 ease-out motion-reduce:transition-none ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >
            Every price on this page comes from your live trip quote — never
            estimated locally. Quotes are versioned and can expire, so we say
            clearly when it&apos;s time to refresh.
          </p>
        </div>

        {/* RIGHT COLUMN */}
        <div
          className={`group w-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-700 ease-out motion-reduce:transition-none sm:p-6 ${
            isVisible
              ? "translate-x-0 scale-100 opacity-100"
              : "translate-x-12 scale-[0.97] opacity-0"
          } hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg`}
          style={{
            transitionDelay: isVisible ? "250ms" : "0ms",
          }}
        >
          {/* CURRENT QUOTE BADGE */}
          <div className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 transition-all duration-300 group-hover:scale-[1.02]">
            <span className="text-xs font-semibold leading-4 text-emerald-600">
              ● Current quote
            </span>
          </div>

          {/* PRICE */}
          <div className="pt-2">
            <p className="text-3xl font-bold leading-[48px] text-gray-900 transition-transform duration-300 group-hover:translate-x-0.5">
              $0.00
            </p>
          </div>

          {/* EXPIRY */}
          <div className="pb-4 pt-1">
            <p className="text-xs font-normal leading-4 text-slate-600">
              Expires in 4:32 · refreshes automatically
            </p>
          </div>

          {/* PASSENGER PRICE */}
          <div className="flex flex-col gap-1 border-b border-slate-200 py-3 transition-colors duration-300 group-hover:border-slate-300 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <span className="text-sm font-normal leading-5 text-slate-600">
              Passenger price
            </span>

            <span className="text-sm font-normal leading-5 text-slate-600 sm:text-right">
              Shown when quote returns a breakdown
            </span>
          </div>

          {/* CURRENCY */}
          <div className="flex flex-col gap-1 border-b border-slate-200 py-3 transition-colors duration-300 group-hover:border-slate-300 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <span className="text-sm font-normal leading-5 text-slate-600">
              Currency
            </span>

            <span className="text-sm font-normal leading-5 text-slate-600 sm:text-right">
              Set by your trip location
            </span>
          </div>

          {/* QUOTE STATUS */}
          <div className="flex flex-col gap-1 pb-6 pt-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <span className="text-sm font-normal leading-5 text-slate-600">
              Quote status
            </span>

            <span className="text-sm font-semibold leading-5 text-emerald-600 transition-transform duration-300 group-hover:scale-[1.02]">
              Current
            </span>
          </div>

          {/* BUTTON */}
          <button
            type="button"
            className="w-full rounded-full bg-blue-600 px-5 py-3 text-center text-sm font-semibold leading-5 text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg active:translate-y-0 active:scale-[0.98] motion-reduce:transform-none"
          >
            Continue with current option
          </button>
        </div>
      </div>
      </div>

      {/* ===== MOBILE (Figma mobile frame, node 1926:1426) ===== */}
      <div className="flex flex-col gap-3 border-t border-[#eef0f6] px-5 py-20 lg:hidden">
        <p className="font-['Inter'] text-[11px] font-bold text-[#2451ff]">
          PRICE &amp; QUOTE
        </p>

        <div className="flex flex-col gap-1.5">
          <h2 className="font-['Inter'] text-xl font-extrabold leading-[25.6px] tracking-[-0.2px] text-[#0f1222]">
            What you see is what&apos;s current.
          </h2>
          <p className="font-['Inter'] text-sm leading-[21.7px] text-[#5a6178]">
            Every price on this page comes from your live trip quote — never
            estimated locally. Quotes are versioned and can expire, so we say
            clearly when it&apos;s time to refresh.
          </p>
        </div>

        <div className="rounded-[20px] border border-[#e4e7f0] bg-gradient-to-b from-[#fbfcff] to-[#f5f7ff] px-[18px] pt-[29px] pb-[23px]">
          <div className="flex items-center gap-2.5">
            <span className="size-1.5 rounded-[3px] bg-[#12875a]" />
            <span className="font-['Inter'] text-[11.5px] font-bold text-[#12875a]">
              Current quote
            </span>
          </div>
          <p className="pt-2 font-['Inter'] text-[30px] font-extrabold tracking-[-0.6px] text-[#0f1222]">
            $0.00
          </p>
          <p className="pb-3.5 font-['Inter'] text-xs text-[#8a90a3]">
            Expires in 4:32 · refreshes automatically
          </p>

          <div className="flex flex-col gap-2.5 border-t border-[#e4e7f0] pt-3">
            <div className="flex items-start justify-between gap-2">
              <span className="font-['Inter'] text-[13px] text-[#5a6178]">
                Passenger price
              </span>
              <span className="max-w-[175px] text-right font-['Inter'] text-[13px] font-semibold text-[#0f1222]">
                Shown when quote returns a breakdown
              </span>
            </div>
            <div className="flex items-start justify-between gap-2">
              <span className="font-['Inter'] text-[13px] text-[#5a6178]">
                Currency
              </span>
              <span className="text-right font-['Inter'] text-[13px] font-semibold text-[#0f1222]">
                Set by your trip location
              </span>
            </div>
            <div className="flex items-start justify-between gap-2">
              <span className="font-['Inter'] text-[13px] text-[#5a6178]">
                Quote status
              </span>
              <span className="text-right font-['Inter'] text-[13px] font-semibold text-[#12875a]">
                Current
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="w-full rounded-xl bg-[#2451ff] p-3.5 text-center font-['Inter'] text-[14.5px] font-bold text-white"
        >
          Continue with current option
        </button>
      </div>
    </section>
  );
}