"use client";

import { useEffect, useRef, useState } from "react";

const topics = [
  {
    title: "Fare",
    description: "Explains and routes — never recalculates or edits a fare here.",
    icon: "sheet",
  },
  {
    title: "Lost item",
    description: "Can't promise driver contact, recovery, fees or timing.",
    icon: "hexagon",
  },
  {
    title: "Service",
    description: "Uses your actual trip context — never a guessed one.",
    icon: "clock",
  },
  {
    title: "Accessibility",
    description: "Minimum-necessary context only — never inferred.",
    icon: "plus",
  },
];

function TopicIcon({ type }: { type: string }) {
  const iconProps = {
    width: 17,
    height: 17,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  };

  if (type === "sheet") {
    return (
      <svg {...iconProps}>
        <rect
          x="4"
          y="3.5"
          width="16"
          height="17"
          rx="2"
          stroke="#2457FF"
          strokeWidth="1.7"
        />
        <path
          d="M7.5 8H16.5M7.5 12H16.5M7.5 16H13"
          stroke="#2457FF"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === "hexagon") {
    return (
      <svg {...iconProps}>
        <path
          d="M7.5 4.5H16.5L21 12L16.5 19.5H7.5L3 12L7.5 4.5Z"
          stroke="#2457FF"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (type === "clock") {
    return (
      <svg {...iconProps}>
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
    );
  }

  // Circle + icon
  return (
    <svg {...iconProps}>
      <circle
        cx="12"
        cy="12"
        r="8.5"
        stroke="#2457FF"
        strokeWidth="1.7"
      />
      <path
        d="M12 8V16M8 12H16"
        stroke="#2457FF"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function GoodToKnow() {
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
      <div className="mx-auto flex w-full max-w-[1760px] flex-col items-start gap-3.5 px-5 sm:px-8 lg:px-16 xl:px-36">

        {/* Heading */}
        <div
          className={`flex w-full flex-col items-start gap-3.5 transition-all duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold leading-5 tracking-tight text-[#707070]">
            GOOD TO KNOW
          </p>

          <h2 className="max-w-[560px] text-3xl font-bold leading-tight text-[#102A5C] sm:text-4xl">
            What each topic can — and can&apos;t — do
          </h2>
        </div>

        {/* Cards */}
        <div className="grid w-full grid-cols-1 gap-4 pt-4 sm:grid-cols-2 lg:grid-cols-4 lg:pt-6">
          {topics.map((topic, index) => (
            <div
              key={topic.title}
              className={`group flex min-h-[190px] w-full flex-col items-start gap-2 rounded-2xl border border-[#E8D98A] bg-white p-5 transition-all duration-700 ease-out hover:-translate-y-2 hover:border-[#F5A623] hover:shadow-[0_16px_40px_-24px_rgba(245,166,35,0.5)] ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              style={{
                transitionDelay: `${150 + index * 100}ms`,
              }}
            >
              {/* Icon */}
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F0F0F0] transition-transform duration-300 group-hover:scale-110">
                <TopicIcon type={topic.icon} />
              </div>

              {/* Title */}
              <div className="pt-1">
                <h3 className="text-sm font-bold leading-5 text-[#102A5C] transition-colors duration-300 group-hover:text-[#2457FF]">
                  {topic.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-xs font-normal leading-5 text-[#525252]">
                {topic.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}