"use client";

import { useEffect, useRef, useState } from "react";

const details = [
  {
    label: "Pickup",
    value: "142 Riverside Mall",
    subtext: "Entrance B, curb pickup",
  },
  {
    label: "Destination",
    value: "Downtown Transit Center",
  },
  {
    label: "Pickup time",
    value: "Thu, Sep 10 · 7:40 AM",
    subtext: "Pickup-local time",
  },
  {
    label: "Ride option",
    value: "Standard · 4 seats",
  },
  {
    label: "Price basis",
    value: "Locked to current quote",
    subtext: "Refreshed automatically if it expires",
  },
  {
    label: "Payment",
    value: "Handled at confirmation step",
  },
];

export default function Confirm() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#f3f4f6] font-['Space_Grotesk']"
    >
      {/* ===== DESKTOP (unchanged) ===== */}
      <div className="hidden border-b border-stone-200 bg-white lg:block">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center px-6 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-20 xl:px-24">
          {/* Header */}
          <div
            className={`w-full max-w-[640px] text-center transition-all duration-700 ease-out ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-tight text-blue-600">
              REVIEW &amp; CONFIRM
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-10 text-neutral-900 sm:text-4xl">
              Review before you confirm
            </h2>

            <p className="mt-2 text-base font-normal leading-6 text-gray-600">
              Nothing is booked until you confirm. Once confirmed, we&apos;ll
              show exactly what that guarantees — and what happens next.
            </p>
          </div>

          {/* Review card */}
          <div
            className={`mt-11 w-full max-w-[640px] rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition-all duration-1000 ease-out sm:p-8 ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            {/* Details */}
            <div>
              {details.map((item, index) => (
                <div
                  key={item.label}
                  className={`flex gap-5 py-4 ${
                    index !== details.length - 1
                      ? "border-b border-stone-200"
                      : ""
                  }`}
                >
                  {/* Label */}
                  <div className="w-[90px] shrink-0 sm:w-[120px]">
                    <span className="text-xs font-normal leading-5 text-zinc-400">
                      {item.label}
                    </span>
                  </div>

                  {/* Value */}
                  <div className="min-w-0 flex-1 text-right">
                    <p className="break-words text-sm font-semibold leading-5 text-neutral-900">
                      {item.value}
                    </p>

                    {item.subtext && (
                      <p className="mt-1 text-xs font-normal leading-5 text-gray-600">
                        {item.subtext}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Action */}
            <div className="flex flex-col items-center gap-3.5 pt-6">
              <button
                type="button"
                className="min-h-11 w-full rounded-full bg-blue-600 px-6 py-3.5 text-base font-semibold leading-6 text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg active:translate-y-0"
              >
                Confirm scheduled booking
              </button>

              <p className="max-w-[560px] text-center text-xs font-normal leading-4 text-zinc-400">
                Confirming reserves your booking. Capacity, supply and driver
                assignment are shown separately below as they progress.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ===== MOBILE (Figma mobile frame, node 1911:929) ===== */}
      <div className="flex flex-col gap-3 px-5 py-20 lg:hidden">
        <p className="font-['Inter'] text-[11px] font-bold tracking-[0.88px] text-[#2457ff]">
          REVIEW &amp; CONFIRM
        </p>

        <div className="flex flex-col gap-1.5">
          <h2 className="font-['Space_Grotesk'] text-[20px] leading-[31px] font-bold text-[#1a1b24]">
            Review before you confirm
          </h2>
          <p className="font-['Inter'] text-[13px] leading-[20.15px] text-[#565a66]">
            Nothing is booked until you confirm. Once confirmed, we&apos;ll
            show exactly what that guarantees — and what happens next.
          </p>
        </div>

        <div className="rounded-2xl border border-[rgba(18,19,28,0.1)] bg-white px-[18px] pt-[26px] pb-[18px]">
          {details.map((item, index) => (
            <div
              key={item.label}
              className={`py-2.5 ${
                index !== details.length - 1
                  ? "border-b border-[rgba(18,19,28,0.1)]"
                  : ""
              }`}
            >
              <span className="font-['Inter'] text-[11px] font-bold tracking-[0.44px] text-[#565a66] uppercase">
                {item.label}
              </span>
              <p className="mt-1 font-['Inter'] text-[14px] leading-[21.7px] font-semibold text-[#1a1b24]">
                {item.value}
              </p>
              {item.subtext && (
                <p className="font-['Inter'] text-[11.5px] leading-[17.83px] text-[#565a66]">
                  {item.subtext}
                </p>
              )}
            </div>
          ))}
        </div>

        <p className="font-['Inter'] text-[11.5px] leading-[17.83px] text-[#565a66]">
          Confirming reserves your booking. Capacity, supply and driver
          assignment are shown separately below as they progress.
        </p>

        <button
          type="button"
          className="w-full rounded-full bg-[#2457ff] p-[15px] text-center font-['Inter'] text-[15px] font-bold text-white"
        >
          Confirm scheduled booking
        </button>
      </div>
    </section>
  );
}