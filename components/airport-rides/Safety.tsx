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
    title: "Masked contact",
    description: "Calls and messages stay in-app — numbers stay private.",
    icon: "refresh",
  },
  {
    title: "Consented location",
    description: "Live location is shared only with your permission.",
    icon: "clock",
  },
  {
    title: "Independent SOS",
    description: "An emergency path that works separately from trip status.",
    icon: "alert",
  },
];

function SafetyIcon({ icon }: { icon: string }) {
  if (icon === "shield") {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M8 1.88L13.17 3.92V7.53C13.17 10.76 11.22 13.42 8 14.12C4.78 13.42 2.83 10.76 2.83 7.53V3.92L8 1.88Z"
          stroke="#5B8CFF"
          strokeWidth="1.56"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (icon === "refresh") {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M13.17 7.2C13.17 4.34 10.85 2.03 8 2.03C5.15 2.03 2.83 4.34 2.83 7.2C2.83 10.05 5.15 12.37 8 12.37"
          stroke="#5B8CFF"
          strokeWidth="1.56"
          strokeLinecap="round"
        />

        <path
          d="M10.13 11.72L8 12.37L8.65 10.24"
          stroke="#5B8CFF"
          strokeWidth="1.56"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (icon === "clock") {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="8"
          cy="8"
          r="5.87"
          stroke="#5B8CFF"
          strokeWidth="1.56"
        />

        <path
          d="M8 4.67V8L10.27 9.33"
          stroke="#5B8CFF"
          strokeWidth="1.56"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="8"
        cy="8"
        r="5.87"
        stroke="#5B8CFF"
        strokeWidth="1.56"
      />

      <path
        d="M8 5.42V8.42"
        stroke="#5B8CFF"
        strokeWidth="1.56"
        strokeLinecap="round"
      />

      <circle
        cx="8"
        cy="10.88"
        r="0.78"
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
      className="w-full overflow-hidden bg-gray-950 py-16 font-['Space_Grotesk'] sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* LEFT COLUMN */}
          <div
            className={`
              transition-all
              duration-700
              ease-out
              ${
                visible
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-10 opacity-0"
              }
            `}
          >
            {/* Label */}
            <p className="text-xs font-semibold leading-5 tracking-tight text-gray-400">
              SAFETY
            </p>

            {/* Heading */}
            <h2 className="mt-3 max-w-[560px] text-3xl font-bold leading-10 tracking-tight text-white sm:text-4xl">
              The same controls, extended to airport trips
            </h2>

            {/* Safety Items */}
            <div className="mt-10 grid grid-cols-1 gap-y-7 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-8">
              {safetyItems.map((item, index) => (
                <div
                  key={item.title}
                  className={`
                    group
                    flex
                    items-start
                    gap-3
                    transition-all
                    duration-500
                    ${
                      visible
                        ? "translate-y-0 opacity-100"
                        : "translate-y-6 opacity-0"
                    }
                  `}
                  style={{
                    transitionDelay: `${200 + index * 100}ms`,
                  }}
                >
                  {/* EXACT FIGMA ICON CONTAINER */}
                  <div
                    className="
                      flex
                      h-9
                      w-9
                      shrink-0
                      items-center
                      justify-center
                      rounded-[10px]
                      border
                      border-gray-800
                      bg-gray-900
                      transition-all
                      duration-300
                      group-hover:border-gray-700
                      group-hover:bg-gray-800
                    "
                  >
                    <SafetyIcon icon={item.icon} />
                  </div>

                  {/* Text */}
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold leading-5 text-white">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-gray-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN - FIGMA IMAGE */}
          <div
            className={`
              relative
              h-[300px]
              overflow-hidden
              rounded-[20px]
              transition-all
              duration-1000
              ease-out
              sm:h-[400px]
              lg:h-[520px]
              ${
                visible
                  ? "translate-x-0 opacity-100"
                  : "translate-x-10 opacity-0"
              }
            `}
            style={{
              transitionDelay: "250ms",
            }}
          >
            <Image
              src="/images/airport-rides/safety.png"
              alt="Airport ride safety"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="
                object-cover
                transition-transform
                duration-700
                hover:scale-[1.03]
              "
            />
          </div>
        </div>
      </div>
    </section>
  );
}