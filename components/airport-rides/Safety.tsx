"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const safetyItems = [
  {
    title: "Verified identity",
    description: "Driver and vehicle shown only after assignment.",
    icon: "shield",
  },
  {
    title: "Consented location",
    description: "Live location is shared only with your permission.",
    icon: "clock",
  },
  {
    title: "Masked contact",
    description: "Calls and messages stay in-app — numbers stay private.",
    icon: "refresh",
  },
  {
    title: "Independent SOS",
    description:
      "An emergency path that works separately from trip status.",
    icon: "alert",
  },
];

function SafetyIcon({ icon }: { icon: string }) {
  const commonProps = {
    width: 18,
    height: 18,
    viewBox: "0 0 18 18",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  };

  if (icon === "shield") {
    return (
      <svg {...commonProps}>
        <path
          d="M9 2.1L14.6 4.25V8.15C14.6 11.65 12.5 14.55 9 15.9C5.5 14.55 3.4 11.65 3.4 8.15V4.25L9 2.1Z"
          stroke="#5B8CFF"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (icon === "clock") {
    return (
      <svg {...commonProps}>
        <circle
          cx="9"
          cy="9"
          r="6.4"
          stroke="#5B8CFF"
          strokeWidth="1.5"
        />
        <path
          d="M9 5.4V9L11.55 10.45"
          stroke="#5B8CFF"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (icon === "refresh") {
    return (
      <svg {...commonProps}>
        <path
          d="M14.5 8.1C14.1 5.3 11.75 3.15 9 3.15C5.95 3.15 3.5 5.62 3.5 8.67C3.5 11.72 5.95 14.2 9 14.2C11.25 14.2 13.2 12.85 14.05 10.9"
          stroke="#5B8CFF"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M11.7 10.35L14.05 10.9L14.6 8.55"
          stroke="#5B8CFF"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg {...commonProps}>
      <circle
        cx="9"
        cy="9"
        r="6.4"
        stroke="#5B8CFF"
        strokeWidth="1.5"
      />

      <path
        d="M9 5.8V9.25"
        stroke="#5B8CFF"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      <circle
        cx="9"
        cy="11.9"
        r="0.9"
        fill="#5B8CFF"
      />
    </svg>
  );
}

export default function Safety() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.12,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden border-t border-white/10 font-['Space_Grotesk']"
    >
      {/* FULL SECTION BACKGROUND IMAGE */}
      <Image
        src="/images/airport-rides/bg2.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* CONTENT */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="flex flex-col gap-8 lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">

          {/* LEFT COLUMN */}
          <div
            className={`flex flex-col items-start transition-all duration-700 ease-out ${
              visible
                ? "translate-x-0 opacity-100"
                : "-translate-x-10 opacity-0"
            }`}
          >
            {/* Label */}
            <p className="text-xs font-semibold uppercase leading-5 tracking-tight text-blue-400 sm:text-gray-300">
              SAFETY
            </p>

            {/* Heading */}
            <h2 className="mt-2 max-w-[600px] text-2xl font-bold leading-tight tracking-tight text-white sm:mt-3 sm:text-4xl sm:leading-10">
              The same controls, extended to airport trips
            </h2>

            {/* Mobile Image */}
            <div className="relative mt-6 h-52 w-full overflow-hidden rounded-[20px] sm:h-72 lg:hidden">
              <Image
                src="/images/airport-rides/safety.png"
                alt="Airport ride safety"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* Safety Items */}
            <div className="mt-8 grid w-full grid-cols-1 gap-y-0 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-8">
              {safetyItems.map((item, index) => (
                <div
                  key={item.title}
                  className={`group flex items-start gap-3 border-t border-white/10 py-4 transition-all duration-500 sm:border-t-0 sm:py-0 ${
                    visible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-6 opacity-0"
                  }`}
                  style={{
                    transitionDelay: `${200 + index * 100}ms`,
                  }}
                >
                  {/* Icon */}
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-white/10 bg-transparent transition-all duration-300 group-hover:border-blue-400/30">
                    <SafetyIcon icon={item.icon} />
                  </div>

                  {/* Text */}
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold leading-5 text-white">
                      {item.title}
                    </h3>

                    <p className="mt-1 max-w-[240px] font-['Inter'] text-xs leading-5 text-gray-400 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div
            className={`relative hidden h-[400px] overflow-hidden rounded-[20px] transition-all duration-1000 ease-out lg:block lg:h-[520px] ${
              visible
                ? "translate-x-0 opacity-100"
                : "translate-x-10 opacity-0"
            }`}
            style={{
              transitionDelay: "250ms",
            }}
          >
            <Image
              src="/images/airport-rides/safety.png"
              alt="Airport ride safety"
              fill
              sizes="50vw"
              className="object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}