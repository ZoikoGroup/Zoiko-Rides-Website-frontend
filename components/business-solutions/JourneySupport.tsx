"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

function ClockIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M12 7v5l3.2 2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WarningIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path
        d="M12 3.5 21 19a1.5 1.5 0 0 1-1.3 2.25H4.3A1.5 1.5 0 0 1 3 19l9-15.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M12 9v4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="12" cy="16.5" r="1" fill="currentColor" />
    </svg>
  );
}

function PlusCircleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M12 8v8M8 12h8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

const cards = [
  {
    title: "Role-scoped visibility",
    description: (
      <>
        Authorized Business users may have journey context — never unrestricted
        precise location or trip history.
      </>
    ),
    icon: <ClockIcon />,
    iconStyle: "bg-blue-400/15 text-blue-300",
  },
  {
    title: "Safety, kept distinct",
    description: (
      <>
        Safety-critical concerns route to the approved Safety/emergency process
        — never replaced by general support.
      </>
    ),
    icon: <WarningIcon />,
    iconStyle: "bg-orange-400/15 text-orange-300",
    link: "Safety →",
  },
  {
    title: "Accessibility, cross-cutting",
    description: (
      <>
        Assistance requirements can be matched to capability across every
        solution — never a universal guarantee.
      </>
    ),
    icon: <PlusCircleIcon />,
    iconStyle: "bg-blue-400/15 text-blue-300",
  },
];

export default function JourneySupport() {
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

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-transparent font-['Space_Grotesk']"
    >
      {/* =====================================================
          BACKGROUND IMAGE
      ===================================================== */}
      <img
        src="/images/business-solutions/bg.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 z-0 h-full w-full object-cover opacity-100"
      />

      {/* =====================================================
          CONTENT
      ===================================================== */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1760px] flex-col gap-3.5 px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-20 2xl:px-36">

        {/* Header */}
        <div
          className={`flex flex-col items-start gap-3.5 transition-all duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold leading-5 tracking-tight text-blue-300">
            S6 · JOURNEY VISIBILITY, SAFETY &amp; SUPPORT
          </p>

          <h2 className="max-w-[600px] text-3xl font-bold leading-10 text-white sm:text-4xl">
            Keep the right people informed, route help correctly
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-4 pt-5 md:grid-cols-2 xl:grid-cols-3">
          {cards.map((card, index) => (
            <article
              key={card.title}
              style={{
                transitionDelay: `${150 + index * 120}ms`,
              }}
              className={`group rounded-2xl border border-blue-400/25 bg-blue-950/60 px-5 py-5 backdrop-blur-sm transition-all duration-700 ease-out hover:-translate-y-1 hover:border-blue-400/50 hover:bg-blue-950/70 ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
            >
              {/* Icon */}
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-[10px] transition-transform duration-300 group-hover:scale-110 ${card.iconStyle}`}
              >
                {card.icon}
              </div>

              {/* Title */}
              <h3 className="mt-2.5 text-sm font-bold leading-5 text-white">
                {card.title}
              </h3>

              {/* Description */}
              <p className="mt-1.5 text-xs leading-5 text-blue-200/90">
                {card.description}
              </p>

              {/* Safety Link */}
              {card.link && (
                <Link
                  href="/safety"
                  className="mt-2 inline-block text-sm font-bold leading-5 text-blue-400 transition-all duration-200 hover:translate-x-1 hover:text-blue-300"
                >
                  {card.link}
                </Link>
              )}
            </article>
          ))}
        </div>

        {/* Business Support */}
        <div
          className={`pt-2.5 transition-all delay-500 duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
        >
          <Link
            href="/business-support"
            className="inline-block rounded-full bg-orange-500/15 px-6 py-3.5 text-base font-bold text-orange-300 transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange-500/25 hover:shadow-lg"
          >
            Business Support
          </Link>
        </div>
      </div>
    </section>
  );
}