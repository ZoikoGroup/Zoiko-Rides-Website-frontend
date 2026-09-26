"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const accessibilityOptions = [
  "Wheelchair-accessible vehicle (ramp)",
  "Foldable wheelchair storage",
  "Service animal accommodation",
  "Additional pickup time needed",
];

export default function Accessibility() {
  const [selectedOptions, setSelectedOptions] = useState<string[]>([
    accessibilityOptions[0],
  ]);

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

  const toggleOption = (option: string) => {
    setSelectedOptions((current) =>
      current.includes(option)
        ? current.filter((item) => item !== option)
        : [...current, option]
    );
  };

  return (
    <section
      ref={sectionRef}
      className="w-full font-['Space_Grotesk']"
    >
      {/* ===== DESKTOP (unchanged) ===== */}
      <div className="hidden bg-slate-50 py-16 sm:py-20 lg:block lg:py-24">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-5 sm:px-8 lg:px-16 xl:px-24">
        {/* HEADER */}
        <div
          className={`flex w-full flex-col items-start gap-3 transition-all duration-700 ease-out motion-reduce:transition-none ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <div className="flex flex-col items-start gap-3.5">
            <p className="text-xs font-semibold uppercase leading-5 tracking-tight text-blue-600">
              ACCESSIBILITY
            </p>

            <h2 className="text-3xl font-bold leading-10 tracking-tight text-gray-900 sm:text-4xl">
              Tell us what you need — we&apos;ll match it.
            </h2>
          </div>

          <p
            className={`max-w-[700px] text-base font-normal leading-6 text-slate-600 transition-all delay-150 duration-700 ease-out motion-reduce:transition-none ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            }`}
          >
            Add accessibility or assistance requirements before you select.
            Only options that actually match stay eligible, through refresh and
            into booking.
          </p>
        </div>

        {/* MAIN CARD */}
        <div
          className={`grid w-full grid-cols-1 gap-8 rounded-2xl border border-slate-200 bg-white p-5 transition-all delay-200 duration-700 ease-out sm:p-7 lg:grid-cols-2 lg:items-center motion-reduce:transition-none ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
        >
          {/* LEFT COLUMN */}
          <div className="flex w-full flex-col items-start gap-4">
            {/* IMAGE */}
            <div className="group relative h-56 w-full overflow-hidden rounded-xl bg-slate-100 sm:h-64">
              <Image
                src="/images/ride-options/accessibility.png"
                alt="Accessibility assistance"
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/5 transition-all duration-500 group-hover:bg-black/10" />
            </div>

            {/* BUTTON */}
            <Link
              href="/accessibility"
              className="rounded-full border border-gray-900 px-5 py-2.5 text-sm font-semibold leading-5 text-gray-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-900 hover:text-white hover:shadow-md active:translate-y-0 active:scale-95 motion-reduce:transform-none"
            >
              Add accessibility or assistance requirements
            </Link>
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex w-full flex-col gap-2.5">
            {accessibilityOptions.map((option, index) => {
              const isSelected = selectedOptions.includes(option);

              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => toggleOption(option)}
                  className={`group flex w-full items-center justify-between gap-4 rounded-[10px] border px-3.5 py-3 text-left transition-all duration-500 ease-out motion-reduce:transition-none ${
                    isSelected
                      ? "border-blue-600 bg-blue-50"
                      : "border-slate-200 bg-white hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50 hover:shadow-sm"
                  } ${
                    isVisible
                      ? "translate-x-0 opacity-100"
                      : "translate-x-8 opacity-0"
                  }`}
                  style={{
                    transitionDelay: isVisible
                      ? `${350 + index * 100}ms`
                      : "0ms",
                  }}
                >
                  <span className="text-sm font-normal leading-5 text-gray-900 transition-colors duration-300 group-hover:text-gray-950">
                    {option}
                  </span>

                  {/* Custom Checkbox */}
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] border transition-all duration-300 ${
                      isSelected
                        ? "scale-100 border-blue-600 bg-blue-600"
                        : "border-slate-600 bg-white group-hover:border-blue-500"
                    }`}
                  >
                    {isSelected && (
                      <svg
                        width="10"
                        height="10"
                        viewBox="0 0 12 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="animate-check-in"
                      >
                        <path
                          d="M2.5 6L5 8.5L9.5 3.5"
                          stroke="white"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* SELECTED REQUIREMENTS */}
        {selectedOptions.length > 0 && (
          <div
            className={`rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 transition-all duration-600 ease-out motion-reduce:transition-none ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            }`}
            style={{
              transitionDelay: isVisible ? "800ms" : "0ms",
            }}
          >
            <p className="text-sm font-medium text-gray-900">
              {selectedOptions.length} requirement
              {selectedOptions.length > 1 ? "s" : ""} selected
            </p>

            <p className="mt-1 text-xs leading-5 text-slate-600">
              Your selected requirements will be used when matching eligible
              ride options.
            </p>
          </div>
        )}
      </div>
      </div>

      {/* ===== MOBILE (Figma mobile frame, node 1926:1515) ===== */}
      <div className="flex flex-col gap-3 border-t border-[#eef0f6] px-5 py-20 lg:hidden">
        <p className="font-['Inter'] text-[11px] font-bold text-[#2451ff]">
          ACCESSIBILITY
        </p>

        <div className="flex flex-col gap-0.5">
          <h2 className="font-['Inter'] text-xl font-extrabold leading-[25.6px] tracking-[-0.2px] text-[#0f1222]">
            Tell us what you need — we&apos;ll match it
          </h2>
          <p className="pt-1 font-['Inter'] text-sm leading-[21.7px] text-[#5a6178]">
            Add accessibility or assistance requirements before you select.
            Only options that actually match stay eligible, through refresh
            and into booking.
          </p>
        </div>

        <div className="rounded-[14px] border border-[#e4e7f0] bg-white px-1.5 pt-2.5 pb-1">
          {accessibilityOptions.map((option, index) => {
            const isSelected = selectedOptions.includes(option);
            return (
              <button
                key={option}
                type="button"
                onClick={() => toggleOption(option)}
                className={`flex w-full items-center gap-3 px-2.5 py-3 text-left ${
                  index !== accessibilityOptions.length - 1
                    ? "border-b border-[#eef0f6]"
                    : ""
                }`}
              >
                <span
                  className={`flex size-[19px] shrink-0 items-center justify-center rounded-[6px] border ${
                    isSelected
                      ? "border-[#2451ff] bg-[#2451ff]"
                      : "border-[#e4e7f0]"
                  }`}
                >
                  {isSelected && (
                    <span className="font-['Inter'] text-xs font-extrabold text-white">
                      ✓
                    </span>
                  )}
                </span>
                <span className="font-['Inter'] text-[13.5px] text-[#0f1222]">
                  {option}
                </span>
              </button>
            );
          })}
        </div>

        <Link
          href="/accessibility"
          className="w-full rounded-xl border border-[#2451ff] bg-white p-3 text-center font-['Inter'] text-sm font-bold text-[#2451ff]"
        >
          Add accessibility or assistance requirements
        </Link>
      </div>
    </section>
  );
}