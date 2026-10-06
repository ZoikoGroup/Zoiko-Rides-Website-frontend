"use client";

import { useEffect, useRef, useState } from "react";

export default function ChooseYourPlatform() {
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
    <section id="choose-your-platform"
      ref={sectionRef}
      className="w-full overflow-hidden bg-stone-100 py-12 pb-20"
    >
      <div className="mx-auto flex w-full max-w-[1760px] flex-col gap-9 px-6 sm:px-10 md:px-16 lg:px-24 xl:px-36">
        {/* =========================================================
            SECTION HEADER
        ========================================================== */}
        <div className="flex w-full flex-col items-start gap-3.5">
          {/* LABEL */}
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
            <span className="font-['Space_Grotesk'] text-xs font-semibold leading-5 tracking-tight text-zinc-500">
              CHOOSE YOUR PLATFORM
            </span>
          </div>

          {/* HEADING */}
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
            <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-10 text-zinc-900 sm:text-4xl">
              Get the app for your device
            </h2>
          </div>

          {/* DESCRIPTION */}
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
            <p className="font-['Space_Grotesk'] text-base font-normal leading-6 text-zinc-600">
              Pick your platform below — we&apos;ll only show a continuation
              action once it&apos;s
              <br className="hidden md:block" />
              a verified, currently supported destination.
            </p>
          </div>
        </div>

        {/* =========================================================
            PLATFORM CARDS
        ========================================================== */}
        <div className="grid w-full grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
          {/* =======================================================
              IOS CARD
          ======================================================== */}
          <div
            className={`
              group relative flex w-full flex-col
              rounded-[20px]
              bg-white
              p-6 sm:p-8
              outline outline-1 outline-offset-[-1px]
              outline-blue-600
              shadow-[0px_20px_50px_-30px_rgba(36,87,255,0.35)]
              transition-all duration-1000 ease-out
              ${
                isVisible
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-16 opacity-0"
              }
              hover:-translate-y-1
              hover:shadow-[0px_24px_60px_-28px_rgba(36,87,255,0.45)]
              motion-reduce:transform-none
              motion-reduce:transition-none
            `}
            style={{
              transitionDelay: isVisible ? "350ms" : "0ms",
            }}
          >
            {/* =====================================================
                SUGGESTED BADGE
            ====================================================== */}
            <div className="flex flex-col items-start pb-3.5">
              <div
                className="
                  inline-flex
                  items-center
                  gap-[5px]
                  rounded-full
                  bg-emerald-50
                  px-2.5
                  py-[5px]
                  transition-all duration-300
                  group-hover:-translate-y-0.5
                "
              >
                {/* Check */}
                <span className="relative h-2.5 w-2.5 shrink-0">
                  <span
                    className="
                      absolute
                      left-[1.5px]
                      top-[1px]
                      h-[5px]
                      w-[8px]
                      rotate-[-45deg]
                      border-b-[1.5px]
                      border-l-[1.5px]
                      border-blue-600
                    "
                  />
                </span>

                <span className="font-['Space_Grotesk'] text-xs font-bold leading-4 tracking-tight text-blue-600">
                  SUGGESTED FOR THIS DEVICE
                </span>
              </div>
            </div>

            {/* =====================================================
                IOS ICON
            ====================================================== */}
            <div className="flex h-16 w-12 flex-col items-start pb-4">
              <div
                className="
                  flex h-12 w-12
                  items-center justify-center
                  rounded-2xl
                  bg-zinc-900
                  transition-all duration-300
                  group-hover:scale-105
                  group-hover:bg-zinc-800
                "
              >
                <img
                  src="/images/download-app/ios.png"
                  alt="iOS"
                  className="
                    h-6 w-6
                    object-contain
                    transition-transform duration-300
                    group-hover:scale-110
                  "
                />
              </div>
            </div>

            {/* =====================================================
                IOS TITLE
            ====================================================== */}
            <div className="flex flex-col items-start pb-1.5">
              <h3 className="font-['Space_Grotesk'] text-xl font-bold leading-7 text-zinc-900">
                iOS
              </h3>
            </div>

            {/* =====================================================
                IOS DESCRIPTION
            ====================================================== */}
            <div className="flex max-w-[520px] flex-col items-start pb-5 pr-2.5">
              <p className="font-['Space_Grotesk'] text-sm font-normal leading-5 text-zinc-600">
                For iPhone and iPad. Continues straight through to the App
                Store when a listing is verified for your region.
              </p>
            </div>

            {/* =====================================================
                IOS BUTTON
            ====================================================== */}
            <button
              type="button"
              className="
                flex w-full
                items-center justify-center
                rounded-full
                bg-blue-600
                px-6 py-3.5
                outline outline-1 outline-offset-[-1px]
                outline-black/0
                font-['Space_Grotesk']
                text-base font-semibold
                text-white
                transition-all duration-300
                hover:-translate-y-1
                hover:bg-blue-500
                hover:shadow-lg
                hover:shadow-blue-600/20
                active:translate-y-0
                active:scale-[0.98]
              "
            >
              Continue on iOS
            </button>

            {/* =====================================================
                IOS INFO
            ====================================================== */}
            <div className="flex flex-col items-start pt-3.5">
              <div className="flex items-start gap-1.5">
                {/* Circle ! */}
                <span
                  className="
                    mt-[1px]
                    flex h-3 w-3
                    shrink-0
                    items-center justify-center
                    rounded-full
                    border
                    border-zinc-500
                    font-['Space_Grotesk']
                    text-[8px]
                    font-semibold
                    leading-none
                    text-zinc-500
                  "
                >
                  !
                </span>

                <span className="font-['Space_Grotesk'] text-xs font-normal leading-4 text-zinc-500">
                  Opens the App Store, or stays on web if unavailable
                </span>
              </div>
            </div>
          </div>

          {/* =======================================================
              ANDROID CARD
          ======================================================== */}
          <div
            className={`
              group relative flex w-full flex-col
              rounded-[20px]
              bg-white
              px-6 pb-8 pt-6
              sm:px-8 sm:pb-20 sm:pt-8
              outline outline-1 outline-offset-[-1px]
              outline-stone-200
              transition-all duration-1000 ease-out
              ${
                isVisible
                  ? "translate-x-0 opacity-100"
                  : "translate-x-16 opacity-0"
              }
              hover:-translate-y-1
              hover:shadow-[0px_24px_60px_-35px_rgba(0,0,0,0.25)]
              motion-reduce:transform-none
              motion-reduce:transition-none
            `}
            style={{
              transitionDelay: isVisible ? "500ms" : "0ms",
            }}
          >
            {/* =====================================================
                ANDROID ICON
            ====================================================== */}
            <div className="flex h-16 w-12 flex-col items-start pb-4">
              <div
                className="
                  flex h-12 w-12
                  items-center justify-center
                  rounded-2xl
                  bg-zinc-900
                  transition-all duration-300
                  group-hover:scale-105
                  group-hover:bg-zinc-800
                "
              >
                <img
                  src="/images/download-app/android.png"
                  alt="Android"
                  className="
                    h-7 w-7
                    object-contain
                    transition-transform duration-300
                    group-hover:scale-110
                  "
                />
              </div>
            </div>

            {/* =====================================================
                ANDROID TITLE
            ====================================================== */}
            <div className="flex flex-col items-start pb-1.5">
              <h3 className="font-['Space_Grotesk'] text-xl font-bold leading-7 text-zinc-900">
                Android
              </h3>
            </div>

            {/* =====================================================
                ANDROID DESCRIPTION
            ====================================================== */}
            <div className="flex max-w-[520px] flex-col items-start pb-5">
              <p className="font-['Space_Grotesk'] text-sm font-normal leading-5 text-zinc-600">
                For Android phones and tablets. Continues to Google Play when
                a listing is verified for your region.
              </p>
            </div>

            {/* =====================================================
                ANDROID BUTTON
            ====================================================== */}
            <button
              type="button"
              className="
                flex w-full
                items-center justify-center
                rounded-full
                px-6 py-3.5
                outline outline-1 outline-offset-[-1px]
                outline-zinc-900
                font-['Space_Grotesk']
                text-base font-semibold
                text-zinc-900
                transition-all duration-300
                hover:-translate-y-1
                hover:bg-zinc-900
                hover:text-white
                hover:shadow-lg
                active:translate-y-0
                active:scale-[0.98]
              "
            >
              Continue on Android
            </button>

            {/* =====================================================
                ANDROID INFO
            ====================================================== */}
            <div className="flex flex-col items-start pt-3.5">
              <div className="flex items-start gap-1.5">
                {/* Circle ! */}
                <span
                  className="
                    mt-[1px]
                    flex h-3 w-3
                    shrink-0
                    items-center justify-center
                    rounded-full
                    border
                    border-zinc-500
                    font-['Space_Grotesk']
                    text-[8px]
                    font-semibold
                    leading-none
                    text-zinc-500
                  "
                >
                  !
                </span>

                <span className="font-['Space_Grotesk'] text-xs font-normal leading-4 text-zinc-500">
                  Opens Google Play, or stays on web if unavailable
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}