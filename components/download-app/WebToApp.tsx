"use client";

import { useEffect, useRef, useState } from "react";

export default function WebToApp() {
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
      className="w-full overflow-hidden bg-white py-20"
    >
      <div className="mx-auto flex w-full max-w-[1760px] items-center gap-10 px-6 sm:px-10 md:px-16 lg:gap-14 lg:px-24 xl:px-36">
        {/* =========================================================
            LEFT COLUMN
        ========================================================== */}
        <div
          className={`
            flex min-w-0 flex-1
            flex-col items-start gap-3
            transition-all duration-900 ease-out
            ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "-translate-x-12 opacity-0"
            }
          `}
        >
          {/* LABEL */}
          <div className="flex w-full flex-col items-start">
            <span className="font-['Space_Grotesk'] text-xs font-semibold leading-5 tracking-tight text-zinc-500">
              WEB TO APP
            </span>
          </div>

          {/* HEADING */}
          <div
            className={`
              max-w-[460px]
              pt-0.5
              transition-all duration-800 ease-out
              ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }
            `}
            style={{
              transitionDelay: isVisible ? "150ms" : "0ms",
            }}
          >
            <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-10 text-zinc-900 sm:text-4xl">
              Nothing forced, nothing lost
            </h2>
          </div>

          {/* DESCRIPTION */}
          <div
            className={`
              max-w-[528px]
              pb-[0.63px]
              transition-all duration-800 ease-out
              ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }
            `}
            style={{
              transitionDelay: isVisible ? "250ms" : "0ms",
            }}
          >
            <p className="font-['Space_Grotesk'] text-base font-normal leading-6 text-zinc-600">
              Browsing and using Ride on the web never requires the app. If you
              do switch over, your session stays yours — we don&apos;t pass
              trip, account or payment details through the link itself.
            </p>
          </div>
        </div>

        {/* =========================================================
            RIGHT COLUMN
        ========================================================== */}
        <div
          className={`
            flex min-w-0 flex-1
            items-center justify-center
            rounded-[20px]
            bg-stone-100
            p-6 sm:p-8
            transition-all duration-1000 ease-out
            ${
              isVisible
                ? "translate-x-0 scale-100 opacity-100"
                : "translate-x-12 scale-[0.96] opacity-0"
            }
          `}
          style={{
            transitionDelay: isVisible ? "300ms" : "0ms",
          }}
        >
          {/* WEB CARD */}
          <div
            className="
              group
              flex w-28 shrink-0
              flex-col items-center
              gap-[3px]
              rounded-[10px]
              bg-white
              px-4 py-4
              outline outline-1
              outline-offset-[-1px]
              outline-stone-200
              transition-all duration-300
              hover:-translate-y-1
              hover:shadow-md
            "
          >
            <div className="text-center font-['Space_Grotesk'] text-xs font-semibold leading-5 text-zinc-900">
              Web
            </div>

            <div className="flex w-full flex-col items-center">
              <div className="text-center font-['Space_Grotesk'] text-xs font-normal leading-4 text-zinc-500">
                Browsing Ride
              </div>
            </div>
          </div>

          {/* =======================================================
              ARROW
          ======================================================== */}
          <div
            className="
              mx-3
              flex h-4 w-7
              shrink-0
              items-center justify-center
              transition-transform duration-300
              hover:translate-x-1
            "
          >
            <svg
              width="28"
              height="16"
              viewBox="0 0 28 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-7"
            >
              <path
                d="M7.33 4L14 8L7.33 12"
                stroke="#D4D4D4"
                strokeWidth="1.47"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* APP CARD */}
          <div
            className="
              group
              flex w-28 shrink-0
              flex-col items-center
              gap-[3px]
              rounded-[10px]
              bg-white
              px-4 py-4
              outline outline-1
              outline-offset-[-1px]
              outline-stone-200
              transition-all duration-300
              hover:-translate-y-1
              hover:shadow-md
            "
          >
            <div className="text-center font-['Space_Grotesk'] text-xs font-semibold leading-5 text-zinc-900">
              App
            </div>

            <div className="flex w-full flex-col items-center">
              <div className="text-center font-['Space_Grotesk'] text-xs font-normal leading-4 text-zinc-500">
                Opened fresh
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}