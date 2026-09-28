"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const cards = [
  {
    title: "Airport planning",
    description: (
      <>
        Scheduling a pickup at or from an airport? Use Airport rides for
        terminal points, waiting-area rules and meet-and-greet details specific
        to that location.
      </>
    ),
    link: "Go to Airport rides →",
    href: "/airport-rides",
    icon: "airplane",
  },
  {
    title: "Safety & trust",
    description: (
      <>
        Driver verification, live trip sharing, in-trip emergency assistance
        and 24/7 support apply to every scheduled ride the same way they do to
        any Zoiko trip.
      </>
    ),
    link: "See Safety details →",
    href: "/safety",
    icon: "shield",
  },
  {
    title: "Continue across devices",
    description: (
      <>
        Start planning here on the web — your pickup and destination carry over
        automatically if you continue in the app, without exposing trip details
        in the handoff.
      </>
    ),
    link: "Get the app →",
    href: "/download-app",
    icon: "mobile",
  },
];

export default function PlanAhead() {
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
      { threshold: 0.12 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const mobileCards = [
    {
      title: "Airport planning",
      description:
        "Scheduling a pickup at or from an airport? Use Airport rides for terminal points, waiting area rules and meet-and-greet details specific to that location.",
      link: "Go to Airport rides",
      href: "/airport-rides",
      icon: "/images/schedule-ride/mobile-airport-icon.svg",
    },
    {
      title: "Safety & trust",
      description:
        "Driver verification, live trip sharing, in-trip emergency assistance and 24/7 support apply to every scheduled ride the same way they do to any Zoiko trip.",
      link: "See Safety details",
      href: "/safety",
      icon: "/images/schedule-ride/mobile-safety-icon.svg",
    },
    {
      title: "Continue across devices",
      description:
        "Start planning here on the web — your pickup and destination carry over automatically if you continue in the app, without exposing trip details in the handoff.",
      link: "Get the app",
      href: "/download-app",
      icon: "/images/schedule-ride/mobile-devices-icon.svg",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="w-full font-['Space_Grotesk']"
    >
      {/* ===== DESKTOP (unchanged) ===== */}
      <div className="hidden bg-zinc-900 lg:block">
        <div className="mx-auto w-full max-w-[1440px] px-6 py-16 sm:px-8 sm:py-20 lg:px-16 xl:px-36">
          {/* Header */}
          <div
            className={`max-w-[720px] transition-all duration-700 ease-out ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-tight text-indigo-400">
              PLAN AHEAD
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-10 text-white sm:text-4xl">
              Airport planning, safety &amp; continuity
            </h2>

            <p className="mt-3 max-w-[700px] text-base font-normal leading-6 text-neutral-300">
              Scheduled rides carry the same protections as any Zoiko trip — and
              pick up wherever you left off.
            </p>
          </div>

          {/* Cards */}
          <div className="mt-11 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cards.map((card, index) => (
              <div
                key={card.title}
                className={`group flex min-h-[256px] flex-col rounded-2xl border border-slate-800 bg-gray-900 p-7 transition-all duration-700 ease-out hover:-translate-y-1 hover:border-slate-700 hover:bg-gray-800 hover:shadow-xl ${
                  visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-10 opacity-0"
                }`}
                style={{
                  transitionDelay: visible
                    ? `${index * 150}ms`
                    : "0ms",
                }}
              >
                {/* Icon */}
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-800 transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-gray-700">
                  {card.icon === "airplane" && <AirplaneIcon />}
                  {card.icon === "shield" && <ShieldIcon />}
                  {card.icon === "mobile" && <MobileIcon />}
                </div>

                {/* Content */}
                <div className="mt-5">
                  <h3 className="text-base font-bold leading-5 text-white">
                    {card.title}
                  </h3>

                  <p className="mt-2.5 text-sm font-normal leading-5 text-neutral-300">
                    {card.description}
                  </p>
                </div>

                {/* Link */}
                <Link
                  href={card.href}
                  className="mt-auto pt-6 text-left text-base font-normal leading-6 text-blue-300 transition-all duration-300 hover:translate-x-1 hover:text-blue-200"
                >
                  {card.link}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== MOBILE (Figma mobile frame, node 1911:1133) ===== */}
      <div className="flex flex-col gap-3 bg-[#12131c] px-5 py-20 lg:hidden">
        <p className="font-['Inter'] text-[11px] font-bold tracking-[0.88px] text-[#7d94ff]">
          PLAN AHEAD
        </p>

        <div className="flex flex-col gap-1.5">
          <h2 className="font-['Space_Grotesk'] text-[20px] leading-[31px] font-bold text-white">
            Airport planning, safety &amp; continuity
          </h2>
          <p className="font-['Inter'] text-[13px] leading-[20.15px] text-[#a7a9b8]">
            Scheduled rides carry the same protections as any Zoiko trip — and
            pick up wherever you left off.
          </p>
        </div>

        <div className="flex flex-col gap-3 pt-1">
          {mobileCards.map((card) => (
            <div
              key={card.title}
              className="flex flex-col gap-1 rounded-[14px] border border-[rgba(255,255,255,0.12)] bg-[#1b1d2b] p-4"
            >
              <div className="flex size-[34px] items-center justify-center rounded-[9px] bg-[rgba(36,87,255,0.18)]">
                <img src={card.icon} alt="" className="size-[17px]" />
              </div>
              <h3 className="mt-1 font-['Space_Grotesk'] text-sm font-bold text-white">
                {card.title}
              </h3>
              <p className="font-['Inter'] text-xs leading-[18.6px] text-[#a7a9b8]">
                {card.description}
              </p>
              <Link
                href={card.href}
                className="mt-1 flex items-center gap-1.5 transition-transform duration-200 hover:translate-x-1"
              >
                <span className="font-['Inter'] text-xs font-bold text-[#7d94ff]">
                  {card.link}
                </span>
                <img
                  src="/images/schedule-ride/mobile-arrow-link-icon.svg"
                  alt=""
                  className="size-3"
                />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Icons ---------------- */

function AirplaneIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3.5 12L20.5 4.5L15.5 12L20.5 19.5L3.5 12Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
        className="text-indigo-400"
      />
      <path
        d="M9 9.5L6.5 5.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        className="text-indigo-400"
      />
      <path
        d="M9 14.5L6.5 18.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        className="text-indigo-400"
      />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 3L19 6V11.5C19 16.1 16.2 19.3 12 21C7.8 19.3 5 16.1 5 11.5V6L12 3Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
        className="text-indigo-400"
      />
      <path
        d="M9 12L11 14L15 10"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-indigo-400"
      />
    </svg>
  );
}

function MobileIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="7"
        y="3"
        width="10"
        height="18"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.4"
        className="text-indigo-400"
      />
      <path
        d="M10 6H14"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        className="text-indigo-400"
      />
      <circle
        cx="12"
        cy="18"
        r="0.8"
        fill="currentColor"
        className="text-indigo-400"
      />
    </svg>
  );
}