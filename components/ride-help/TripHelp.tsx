"use client";

import { useEffect, useRef, useState } from "react";

export default function TripHelp() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#F5F5F5] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto flex w-full max-w-[1760px] flex-col items-start gap-4 px-5 sm:px-8 lg:gap-6 lg:px-16 xl:px-36">

        {/* Heading */}
        <div
          className={`flex w-full flex-col items-start gap-3 transition-all duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold leading-5 tracking-tight text-[#707070]">
            GET HELP WITH A TRIP
          </p>

          <h2 className="max-w-[560px] text-3xl font-bold leading-tight text-[#102A5C] sm:text-4xl">
            Signed in, we can show you more
          </h2>

          <p className="max-w-[620px] text-sm font-normal leading-6 text-[#525252] sm:text-base">
            Trip-specific help needs sign-in — this shows only your own
            authorized trips, nothing more.
          </p>
        </div>

        {/* Cards */}
        <div className="grid w-full grid-cols-1 gap-5 pt-4 lg:grid-cols-2 lg:gap-6 lg:pt-6">

          {/* Not signed in */}
          <div
            className={`group flex w-full flex-col items-start gap-2 rounded-[20px] border border-[#E8D98A] bg-white px-5 py-6 transition-all duration-700 ease-out sm:px-7 sm:py-7 hover:-translate-y-1 hover:border-[#F5A623] hover:shadow-[0_16px_40px_-24px_rgba(245,166,35,0.5)] ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
            style={{
              transitionDelay: "150ms",
            }}
          >
            <h3 className="text-base font-bold leading-6 text-[#102A5C]">
              Not signed in
            </h3>

            <p className="max-w-[620px] pb-2 text-sm font-normal leading-5 text-[#525252]">
              Sign in to see your recent trips and get help with a specific
              one — you can still browse general topics without an account.
            </p>

            <button
              type="button"
              className="rounded-full bg-[#2457FF] px-6 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1948E6] hover:shadow-[0_10px_24px_-12px_rgba(36,87,255,0.8)]"
            >
              Sign in
            </button>
          </div>

          {/* Example after signing in */}
          <div
            className={`group flex w-full flex-col items-start gap-2 rounded-[20px] border border-[#E8D98A] bg-white p-5 transition-all duration-700 ease-out sm:p-7 hover:-translate-y-1 hover:border-[#F5A623] hover:shadow-[0_16px_40px_-24px_rgba(245,166,35,0.5)] ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
            style={{
              transitionDelay: "250ms",
            }}
          >
            <h3 className="text-base font-bold leading-6 text-[#102A5C]">
              Example: after signing in
            </h3>

            {/* Trip */}
            <div className="flex w-full flex-col gap-4 rounded-2xl border border-[#E8D98A] p-4 sm:flex-row sm:items-center sm:justify-between">

              {/* Trip info */}
              <div className="flex min-w-0 items-center gap-3">

                {/* Clock Icon */}
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[#F0F0F0] transition-transform duration-300 group-hover:scale-105">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="8.5"
                      stroke="#2457FF"
                      strokeWidth="1.7"
                    />

                    <path
                      d="M12 7.5V12L15 14"
                      stroke="#2457FF"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* Trip text */}
                <div className="min-w-0 flex flex-col items-start gap-1.5">
                  <p className="break-words text-sm font-bold leading-5 text-[#102A5C]">
                    Riverside Mall → Downtown Transit Center
                  </p>

                  <p className="text-xs font-normal leading-4 text-[#707070]">
                    Example trip · Yesterday, 6:42 PM
                  </p>
                </div>
              </div>

              {/* Get help */}
              <button
                type="button"
                className="self-start rounded-full px-1 py-1.5 text-left text-base font-semibold leading-6 text-[#2457FF] transition-all duration-300 hover:translate-x-1 hover:text-[#1948E6] sm:self-center"
              >
                Get help →
              </button>
            </div>

            {/* Bottom label */}
            <p className="pt-1 text-xs font-bold leading-4 tracking-tight text-[#707070]">
              SHOWN ONLY WITH YOUR OWN AUTHORIZED TRIPS
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}