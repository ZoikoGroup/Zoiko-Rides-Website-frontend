"use client";

import { useEffect, useRef, useState } from "react";

export default function OnAComputer() {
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
        rootMargin: "0px 0px -50px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-hidden bg-white py-20 font-['Space_Grotesk']"
    >
      <div className="mx-auto flex w-full max-w-[1760px] flex-col items-start gap-3.5 px-6 sm:px-10 md:px-16 lg:px-24 xl:px-36">
        {/* =========================================================
            SECTION LABEL
        ========================================================== */}
        <div
          className={`
            flex w-full flex-col items-start
            transition-all duration-700 ease-out
            ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            }
          `}
        >
          <span className="text-xs font-semibold leading-5 tracking-tight text-zinc-500">
            ON A COMPUTER?
          </span>
        </div>

        {/* =========================================================
            HEADING
        ========================================================== */}
        <div
          className={`
            max-w-[560px]
            pt-[0.8px]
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
          <h2 className="text-3xl font-bold leading-10 text-zinc-900 sm:text-4xl">
            Get the app on your phone
          </h2>
        </div>

        {/* =========================================================
            DESCRIPTION
        ========================================================== */}
        <div
          className={`
            max-w-[620px]
            pb-[0.75px]
            transition-all duration-800 ease-out
            ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }
          `}
          style={{
            transitionDelay: isVisible ? "200ms" : "0ms",
          }}
        >
          <p className="text-base font-normal leading-6 text-zinc-600">
            Scan to continue on your phone, or use the platform links above —
            <br className="hidden sm:block" />
            whichever&apos;s easier.
          </p>
        </div>

        {/* =========================================================
            QR SECTION
        ========================================================== */}
        <div
          className={`
            relative mt-0 flex w-full
            flex-col items-center
            gap-10
            overflow-hidden
            rounded-[20px]
            px-6 py-10
            sm:px-8 sm:py-12
            lg:flex-row
            lg:items-center
            lg:gap-12
            lg:px-11
            lg:pb-11
            lg:pt-16
            transition-all duration-1000 ease-out
            ${
              isVisible
                ? "translate-y-0 scale-100 opacity-100"
                : "translate-y-12 scale-[0.98] opacity-0"
            }
          `}
          style={{
            transitionDelay: isVisible ? "350ms" : "0ms",
          }}
        >
          {/* QR SECTION BACKGROUND IMAGE */}
          <div className="absolute inset-0 -z-0">
            <img
              src="/images/download-app/bg.png"
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          {/* =======================================================
              LEFT CONTENT
          ======================================================== */}
          <div
            className={`
              relative z-10
              flex w-full flex-1
              flex-col items-start gap-2
              transition-all duration-900 ease-out
              ${
                isVisible
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-10 opacity-0"
              }
            `}
            style={{
              transitionDelay: isVisible ? "500ms" : "0ms",
            }}
          >
            {/* TITLE */}
            <div className="flex w-full flex-col items-start">
              <h3 className="text-xl font-bold leading-7 text-white">
                Scan with your phone
              </h3>
            </div>

            {/* DESCRIPTION */}
            <div className="w-full max-w-96">
              <p className="text-sm font-normal leading-5 text-neutral-300">
                The code opens this same page on your phone, where the
                <br className="hidden md:block" />
                right platform action is waiting. It&apos;s a convenience, not
                the
                <br className="hidden md:block" />
                only way in — every link here works on its own.
              </p>
            </div>

            {/* =====================================================
                PLATFORM BUTTONS
            ====================================================== */}
            <div className="flex w-full flex-wrap items-start gap-3 pt-3">
              {/* IOS */}
              <button
                type="button"
                className="
                  rounded-full
                  px-6 py-3.5
                  outline outline-1
                  outline-offset-[-1px]
                  outline-white/50
                  text-base
                  font-semibold
                  leading-6
                  text-white
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:bg-white/10
                  hover:shadow-lg
                  active:translate-y-0
                  active:scale-95
                "
              >
                Continue on iOS
              </button>

              {/* ANDROID */}
              <button
                type="button"
                className="
                  rounded-full
                  px-6 py-3.5
                  outline outline-1
                  outline-offset-[-1px]
                  outline-white/50
                  text-base
                  font-semibold
                  leading-6
                  text-white
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:bg-white/10
                  hover:shadow-lg
                  active:translate-y-0
                  active:scale-95
                "
              >
                Continue on Android
              </button>
            </div>
          </div>

          {/* =======================================================
              QR CODE CARD
          ======================================================== */}
          <div
            className={`
              group relative z-10
              flex w-full max-w-44
              shrink-0
              flex-col items-center
              gap-2.5
              rounded-2xl
              bg-white
              p-5
              transition-all duration-900 ease-out
              ${
                isVisible
                  ? "translate-x-0 opacity-100"
                  : "translate-x-10 opacity-0"
              }
              hover:-translate-y-2
              hover:shadow-2xl
            `}
            style={{
              transitionDelay: isVisible ? "650ms" : "0ms",
            }}
          >
            {/* QR IMAGE */}
            <div
              className="
                h-32 w-32
                overflow-hidden
                rounded-md
                bg-zinc-900
                transition-transform duration-500
                group-hover:scale-105
              "
            >
              <img
                src="/images/download-app/qr.png"
                alt="QR code to continue on your phone"
                className="
                  h-full
                  w-full
                  object-cover
                  transition-transform duration-500
                  group-hover:scale-105
                "
              />
            </div>

            {/* QR TEXT */}
            <div className="flex flex-col items-center px-[4.84px]">
              <p className="text-center text-xs font-normal leading-4 text-zinc-500">
                Scan with your phone&apos;s
                <br />
                camera
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}