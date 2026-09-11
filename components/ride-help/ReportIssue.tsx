"use client";

import { useEffect, useRef, useState } from "react";

const states = [
  {
    title: "Starting",
    description: "Your request is being sent — not yet accepted.",
    icon: "clock",
    iconBg: "bg-[#F5A623]/15",
    iconColor: "#F5A623",
  },
  {
    title: "Accepted",
    description: "Confirmed only after the support system accepts it.",
    icon: "tick",
    iconBg: "bg-[#39B86F]/20",
    iconColor: "#5BD18A",
  },
  {
    title: "Failed",
    description: "We'll say so plainly, with a retry option.",
    icon: "info",
    iconBg: "bg-white/8",
    iconColor: "#A8C0E8",
  },
  {
    title: "Degraded",
    description: "Support is slower than usual — still reachable.",
    icon: "clock",
    iconBg: "bg-white/8",
    iconColor: "#A8C0E8",
  },
];

function StateIcon({
  type,
  color,
}: {
  type: string;
  color: string;
}) {
  if (type === "clock") {
    return (
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="12"
          cy="12"
          r="8.5"
          stroke={color}
          strokeWidth="1.7"
        />
        <path
          d="M12 7.5V12L15 14"
          stroke={color}
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (type === "tick") {
    return (
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M5.5 12.5L9.5 16.5L18.5 7.5"
          stroke={color}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="12"
        cy="12"
        r="8.5"
        stroke={color}
        strokeWidth="1.7"
      />

      <path
        d="M12 7.5V13"
        stroke={color}
        strokeWidth="1.7"
        strokeLinecap="round"
      />

      <circle
        cx="12"
        cy="16.5"
        r="1"
        fill={color}
      />
    </svg>
  );
}

export default function ReportIssue() {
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
      className="w-full bg-[#0B1730] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto flex w-full max-w-[1760px] flex-col items-start gap-3 px-5 sm:px-8 lg:px-16 xl:px-36">

        {/* Header */}
        <div
          className={`flex w-full flex-col items-start gap-3.5 transition-all duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold leading-5 tracking-tight text-[#7897D1]">
            REPORT AN ISSUE
          </p>

          <h2 className="max-w-[560px] text-3xl font-bold leading-tight text-white sm:text-4xl">
            Help orchestrates — it doesn&apos;t decide
          </h2>

          <p className="max-w-[620px] text-sm font-normal leading-6 text-[#A8C0E8] sm:text-base">
            When you report an issue, here&apos;s the honest range of what
            you might see.
          </p>
        </div>

        {/* State Cards */}
        <div className="grid w-full grid-cols-1 gap-3.5 pt-4 sm:grid-cols-2 lg:grid-cols-4 lg:pt-6">
          {states.map((state, index) => (
            <div
              key={state.title}
              className={`group flex min-h-[190px] w-full flex-col items-start gap-1 rounded-2xl border border-[#20375F] bg-[#12284A] p-5 transition-all duration-700 ease-out hover:-translate-y-2 hover:border-[#315488] hover:shadow-[0_18px_40px_-25px_rgba(36,87,255,0.55)] ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              style={{
                transitionDelay: `${150 + index * 100}ms`,
              }}
            >
              {/* Icon */}
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-lg transition-transform duration-300 group-hover:scale-110 ${state.iconBg}`}
              >
                <StateIcon
                  type={state.icon}
                  color={state.iconColor}
                />
              </div>

              {/* Title */}
              <div className="pt-1.5">
                <h3 className="text-sm font-bold leading-5 text-white">
                  {state.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-xs font-normal leading-4 text-[#7897D1]">
                {state.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div
          className={`flex w-full items-start gap-2 pt-2 transition-all duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
          style={{
            transitionDelay: "600ms",
          }}
        >
          {/* Small circle ! icon */}
          <div className="mt-1 flex h-3 w-3 shrink-0 items-center justify-center">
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
                r="8.5"
                stroke="#7897D1"
                strokeWidth="1.7"
              />

              <path
                d="M12 7.5V13"
                stroke="#7897D1"
                strokeWidth="1.7"
                strokeLinecap="round"
              />

              <circle
                cx="12"
                cy="16.5"
                r="1"
                fill="#7897D1"
              />
            </svg>
          </div>

          <p className="text-xs font-normal leading-5 text-[#7897D1]">
            We never show &quot;submitted&quot; before the support system
            actually accepts it — and retrying never creates a duplicate
            case.
          </p>
        </div>
      </div>
    </section>
  );
}