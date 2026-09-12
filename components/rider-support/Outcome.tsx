"use client";

import { useEffect, useRef, useState } from "react";

const states = [
  {
    title: "Acknowledged",
    description:
      "Your request was received — next step shown here, not a guessed ETA.",
    icon: "tick",
    iconBg: "bg-[#3DDC97]/20",
    iconColor: "#3DDC97",
  },
  {
    title: "Sign-in needed",
    description:
      "We need to securely confirm it's you before continuing.",
    icon: "clock",
    iconBg: "bg-[#F5A623]/15",
    iconColor: "#F5A623",
  },
  {
    title: "Temporarily unavailable",
    description:
      "We'll say so plainly, with Help centre and Contact still reachable.",
    icon: "info",
    iconBg: "bg-white/[0.08]",
    iconColor: "#9DB7E8",
  },
];

function StateIcon({
  type,
  color,
}: {
  type: string;
  color: string;
}) {
  if (type === "tick") {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M5 12.5L9.5 17L19 7"
          stroke={color}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (type === "clock") {
    return (
      <svg
        width="18"
        height="18"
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

  return (
    <svg
      width="18"
      height="18"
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
      <circle cx="12" cy="16.5" r="1" fill={color} />
    </svg>
  );
}

export default function Outcome() {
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
      className="relative w-full overflow-hidden bg-transparent py-12 sm:py-16 lg:py-20"
    >
      {/* =====================================================
          BACKGROUND IMAGE
      ===================================================== */}
      <img
        src="/images/rider-support/bg2.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 z-0 h-full w-full object-cover"
      />

      {/* =====================================================
          DARK OVERLAY
          Keeps the background image visible while improving
          text readability.
      ===================================================== */}
      <div
        className="absolute inset-0 z-[1] bg-[#020817]/45"
        aria-hidden="true"
      />

      {/* =====================================================
          CONTENT
      ===================================================== */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1760px] flex-col items-start gap-8 px-5 sm:px-8 lg:gap-10 lg:px-16 xl:px-36">
        {/* Heading */}
        <div
          className={`flex w-full flex-col items-start gap-3 transition-all duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold leading-5 tracking-tight text-[#6D9FEA]">
            WHAT HAPPENS AFTER YOU CONTINUE
          </p>

          <h2 className="max-w-[560px] text-3xl font-bold leading-tight text-white sm:text-4xl">
            A clear outcome, not a black box
          </h2>
        </div>

        {/* State Cards */}
        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {states.map((state, index) => (
            <div
              key={state.title}
              className={`group flex w-full flex-col items-start gap-1.5 rounded-2xl border border-[#29416E] bg-transparent p-5 transition-all duration-700 ease-out hover:-translate-y-2 hover:border-[#3E5F96] hover:bg-white/[0.03] hover:shadow-[0_18px_45px_-25px_rgba(36,87,255,0.45)] ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              style={{
                transitionDelay: `${150 + index * 120}ms`,
              }}
            >
              {/* Label */}
              <p className="text-[10px] font-bold leading-4 tracking-tight text-[#6D9FEA]">
                EXAMPLE STATE
              </p>

              {/* Icon */}
              <div
                className={`mt-0.5 flex h-9 w-8 items-center justify-center rounded-lg transition-transform duration-300 group-hover:scale-110 ${state.iconBg}`}
              >
                <StateIcon
                  type={state.icon}
                  color={state.iconColor}
                />
              </div>

              {/* Title */}
              <h3 className="pt-1.5 text-sm font-bold leading-5 text-white transition-colors duration-300 group-hover:text-[#DCE8FF]">
                {state.title}
              </h3>

              {/* Description */}
              <p className="text-xs font-normal leading-4 text-[#6D9FEA]">
                {state.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}