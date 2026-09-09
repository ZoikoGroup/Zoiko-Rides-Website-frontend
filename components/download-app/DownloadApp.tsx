"use client";

import { useEffect, useRef, useState } from "react";

export default function DownloadApp() {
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
        rootMargin: "0px 0px -50px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-hidden bg-gray-950 pt-16"
    >
      <div className="mx-auto w-full max-w-[1760px] px-6 pb-16 sm:px-10 md:px-16 lg:px-24 xl:px-36">
        {/* =========================================================
            TWO COLUMN LAYOUT
        ========================================================== */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          {/* =======================================================
              LEFT COLUMN
          ======================================================== */}
          <div className="flex w-full max-w-[560px] flex-col items-start">
            {/* RIDE / LEARN */}
            <div
              className={`
                transition-all duration-700 ease-out
                ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0"
                }
              `}
            >
              <span className="font-['Space_Grotesk'] text-xs font-semibold leading-5 tracking-tight text-yellow-500">
                RIDE / LEARN
              </span>
            </div>

            {/* HEADING */}
            <div
              className={`
                mt-3.5 pb-1.5
                transition-all duration-800 ease-out
                ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }
              `}
              style={{
                transitionDelay: isVisible ? "100ms" : "0ms",
              }}
            >
              <h2 className="font-['Space_Grotesk'] text-4xl font-bold leading-[1.1] text-white sm:text-5xl sm:leading-[52.5px]">
                Download the app
              </h2>
            </div>

            {/* YELLOW LINE */}
            <div
              className={`
                mt-1 h-1 bg-yellow-500
                transition-all duration-700 ease-out
                ${isVisible ? "w-24 opacity-100" : "w-0 opacity-0"}
              `}
              style={{
                transitionDelay: isVisible ? "200ms" : "0ms",
              }}
            />

            {/* DESCRIPTION */}
            <div
              className={`
                max-w-[420px] pt-[5px]
                transition-all duration-800 ease-out
                ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }
              `}
              style={{
                transitionDelay: isVisible ? "300ms" : "0ms",
              }}
            >
              <p className="font-['Space_Grotesk'] text-base font-normal leading-6 text-slate-300">
                Continue your trip on iOS or Android. We show only
                <br className="hidden sm:block" />
                the app destinations currently approved for your
                <br className="hidden sm:block" />
                platform and region.
              </p>
            </div>

            {/* =====================================================
                BUTTONS
            ====================================================== */}
            <div
              className={`
                flex flex-wrap items-center gap-4 pt-3.5
                transition-all duration-800 ease-out
                ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }
              `}
              style={{
                transitionDelay: isVisible ? "400ms" : "0ms",
              }}
            >
              {/* CHOOSE YOUR PLATFORM */}
              <button
                type="button"
                className="
                  flex items-center gap-2
                  rounded-full
                  bg-blue-600
                  px-6 py-3.5
                  outline outline-1 outline-offset-[-1px]
                  outline-black/0
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:bg-blue-500
                  hover:shadow-lg hover:shadow-blue-600/20
                  active:translate-y-0
                  active:scale-95
                "
              >
                {/* Phone Icon */}
                <span className="relative h-4 w-4 shrink-0 overflow-hidden">
                  <span
                    className="
                      absolute left-[4px] top-[1.33px]
                      h-3.5 w-2
                      rounded-[2px]
                      outline outline-[1.6px]
                      outline-offset-[-0.8px]
                      outline-white
                    "
                  />

                  <span
                    className="
                      absolute left-[7.33px] top-[12px]
                      h-0 w-[1.33px]
                      outline outline-[1.6px]
                      outline-offset-[-0.8px]
                      outline-white
                    "
                  />
                </span>

                <span className="whitespace-nowrap font-['Space_Grotesk'] text-base font-semibold text-white">
                  Choose your platform
                </span>
              </button>

              {/* GET A RIDE */}
              <button
                type="button"
                className="
                  flex items-center justify-center
                  rounded-full
                  px-6 py-3.5
                  outline outline-1 outline-offset-[-1px]
                  outline-white/50
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:bg-white/5
                  hover:shadow-lg
                  active:translate-y-0
                  active:scale-95
                "
              >
                <span className="whitespace-nowrap font-['Space_Grotesk'] text-base font-semibold text-white">
                  Get a ride
                </span>
              </button>
            </div>

            {/* =====================================================
                AVAILABILITY MESSAGE
            ====================================================== */}
            <div
              className={`
                mt-8 w-full max-w-[520px]
                border-t border-gray-800
                pt-4
                transition-all duration-800 ease-out
                ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }
              `}
              style={{
                transitionDelay: isVisible ? "500ms" : "0ms",
              }}
            >
              <div className="flex items-start gap-3">
                {/* CIRCLE INFO ICON */}
                <div
                  className="
                    mt-0.5
                    flex h-4 w-4
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-gray-400
                    text-[10px]
                    font-semibold
                    leading-none
                    text-gray-400
                  "
                >
                  !
                </div>

                {/* MESSAGE */}
                <p className="max-w-[480px] font-['Space_Grotesk'] text-sm font-normal leading-5 text-gray-400 sm:text-base sm:leading-6">
                  Store and platform availability can vary by region and
                  device. We never claim availability we haven&apos;t
                  verified.
                </p>
              </div>
            </div>
          </div>

          {/* =======================================================
              RIGHT COLUMN
          ======================================================== */}
          <div
            className={`
              group relative w-full
              transition-all duration-[1200ms] ease-out
              ${
                isVisible
                  ? "translate-x-0 scale-100 opacity-100"
                  : "translate-x-20 scale-[0.94] opacity-0"
              }
              motion-reduce:transform-none
              motion-reduce:transition-none
            `}
            style={{
              transitionDelay: isVisible ? "250ms" : "0ms",
            }}
          >
            {/* IMAGE CONTAINER */}
            <div
              className="
                relative
                h-[320px]
                w-full
                overflow-hidden
                rounded-[20px]
                bg-gray-900
                sm:h-[360px]
                lg:h-96
                transition-all duration-500
                group-hover:-translate-y-1
                group-hover:shadow-2xl
              "
            >
              {/* IMAGE */}
              <img
                src="/images/download-app/download-app.png"
                alt="Download the app"
                className="
                  absolute inset-0
                  h-full w-full
                  object-cover
                  transition-transform
                  duration-[1400ms]
                  ease-out
                  group-hover:scale-105
                  motion-reduce:transform-none
                "
              />

              {/* IMAGE OVERLAY */}
              <div
                className="
                  pointer-events-none
                  absolute inset-0
                  bg-gradient-to-t
                  from-black/40
                  via-transparent
                  to-transparent
                  transition-opacity duration-500
                  group-hover:from-black/30
                "
              />

              {/* =================================================
                  CONTINUE ON YOUR PHONE
              ================================================== */}
              <div
                className={`
                  absolute
                  bottom-6
                  left-1/2
                  z-10
                  w-[calc(100%-32px)]
                  max-w-[596px]
                  -translate-x-1/2
                  transition-all duration-800 ease-out
                  ${
                    isVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-10 opacity-0"
                  }
                  group-hover:-translate-y-1
                `}
                style={{
                  transitionDelay: isVisible ? "900ms" : "0ms",
                }}
              >
                <div
                  className="
                    flex
                    items-center
                    gap-3
                    rounded-2xl
                    bg-gray-900/70
                    px-5 py-4
                    outline
                    outline-1
                    outline-offset-[-1px]
                    outline-gray-800
                    backdrop-blur-[3px]
                  "
                >
                  {/* PHONE ICON */}
                  <div className="relative h-5 w-5 shrink-0 overflow-hidden">
                    <span
                      className="
                        absolute left-[5px] top-[1.67px]
                        h-4 w-2.5
                        rounded-[2px]
                        outline outline-2
                        outline-offset-[-0.92px]
                        outline-blue-400
                        transition-transform duration-300
                        group-hover:scale-110
                      "
                    />

                    <span
                      className="
                        absolute left-[9.17px] top-[15px]
                        h-0 w-[1.67px]
                        outline outline-2
                        outline-offset-[-0.92px]
                        outline-blue-400
                      "
                    />
                  </div>

                  {/* CARD TEXT */}
                  <div className="flex min-w-0 flex-col">
                    <div className="font-['Space_Grotesk'] text-sm font-semibold leading-5 text-white">
                      Continue on your phone
                    </div>

                    <div className="font-['Space_Grotesk'] text-xs font-normal leading-4 text-gray-400">
                      Available platform actions shown below
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
          BOTTOM GRADIENT
      ========================================================== */}
      <div
        className={`
          h-16 w-full
          bg-gradient-to-r from-indigo-950 to-orange-500
          transition-all duration-1000 ease-out
          ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }
        `}
        style={{
          transitionDelay: isVisible ? "1100ms" : "0ms",
        }}
      />
    </section>
  );
}