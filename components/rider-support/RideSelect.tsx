"use client";

import { useEffect, useRef, useState } from "react";

const rides = [
  {
    route: "Riverside Mall → Downtown Transit Center",
    time: "Example ride · Yesterday, 6:42 PM",
  },
  {
    route: "Home → Riverside International (RIV)",
    time: "Example ride · Tuesday, 7:15 AM",
  },
];

function ShieldIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 3L19 6V11.5C19 16.1 16.1 19.9 12 21C7.9 19.9 5 16.1 5 11.5V6L12 3Z"
        stroke="#F5A623"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 12L11 14L15 10"
        stroke="#F5A623"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ClockIcon() {
  return (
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
        r="9"
        stroke="#F5A623"
        strokeWidth="1.5"
      />
      <path
        d="M12 7V12L15 14"
        stroke="#F5A623"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="#707070"
        strokeWidth="1.5"
      />
      <path
        d="M12 10.5V16"
        stroke="#707070"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="12" cy="7.5" r="0.9" fill="#707070" />
    </svg>
  );
}

export default function RideSelect() {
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
      className="w-full bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto flex w-full max-w-[1760px] flex-col items-start gap-3 px-5 sm:px-8 lg:px-16 xl:px-36">

        {/* Heading */}
        <div
          className={`flex w-full flex-col items-start transition-all duration-700 ease-out ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold leading-5 tracking-tight text-[#707070]">
            FINDING YOUR RIDE
          </p>

          <h2 className="mt-1 max-w-[560px] text-3xl font-bold leading-tight text-[#102A5C] sm:text-4xl lg:text-[40px] lg:leading-[48px]">
            Select the ride this is about
          </h2>

          <p className="mt-2 max-w-[620px] text-sm font-normal leading-6 text-[#525252] sm:text-base">
            Recognizable ride summaries only — never a trip ID to remember.
          </p>
        </div>

        {/* Sign In Card */}
        <div
          className={`mt-5 flex w-full flex-col items-center gap-2 rounded-[20px] bg-[#F2F2F2] p-6 transition-all duration-700 ease-out sm:mt-6 sm:p-7 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
          style={{
            transitionDelay: isVisible ? "150ms" : "0ms",
          }}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EDEDED] transition-transform duration-300 hover:scale-110">
            <ShieldIcon />
          </div>

          <div className="flex w-full flex-col items-center pt-2">
            <h3 className="text-center text-base font-bold leading-6 text-[#102A5C]">
              Sign in to continue
            </h3>
          </div>

          <div className="flex w-full flex-col items-center pb-2.5">
            <p className="text-center text-xs font-normal leading-5 text-[#525252] sm:text-sm">
              We&apos;ll pull up your recent rides — nothing else from your
              account is shown here.
            </p>
          </div>

          <button
            type="button"
            className="w-full rounded-full bg-[#2457FF] px-6 py-3.5 text-center text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#3465FF] hover:shadow-[0_8px_20px_rgba(36,87,255,0.25)] active:translate-y-0 sm:w-auto sm:min-w-[180px] sm:text-base"
          >
            Sign in
          </button>
        </div>

        {/* Ride List */}
        <div className="mt-2 flex w-full flex-col items-start gap-3">
          {rides.map((ride, index) => (
            <div
              key={ride.route}
              className={`group flex w-full flex-col gap-4 rounded-2xl border border-[#E8D98A] px-4 py-4 transition-all duration-700 ease-out hover:-translate-y-1 hover:border-[#F5A623] hover:shadow-[0_10px_25px_rgba(16,42,92,0.07)] sm:flex-row sm:items-center sm:justify-between sm:px-5 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              style={{
                transitionDelay: isVisible
                  ? `${250 + index * 100}ms`
                  : "0ms",
              }}
            >
              {/* Ride Details */}
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#EDEDED] transition-transform duration-300 group-hover:scale-110">
                  <ClockIcon />
                </div>

                <div className="flex min-w-0 flex-col items-start gap-1">
                  <p className="break-words text-sm font-bold leading-5 text-[#102A5C] transition-colors duration-300 group-hover:text-[#F5A623]">
                    {ride.route}
                  </p>

                  <p className="text-xs font-normal leading-4 text-[#707070]">
                    {ride.time}
                  </p>
                </div>
              </div>

              {/* Select Button */}
              <button
                type="button"
                className="self-start rounded-full px-2 py-2 text-left text-base font-semibold leading-6 text-[#2457FF] transition-all duration-300 hover:bg-[#2457FF]/5 hover:text-[#1746E8] active:scale-95 sm:self-auto"
              >
                Select →
              </button>
            </div>
          ))}

          {/* Information Note */}
          <div className="flex w-full items-start gap-1.5 pt-1">
            <div className="mt-0.5 shrink-0">
              <InfoIcon />
            </div>

            <p className="text-xs font-normal leading-4 text-[#707070]">
              Shown with date, time and route only — pulled from your actual
              trip history, never invented here.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}