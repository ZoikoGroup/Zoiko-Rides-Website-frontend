"use client";

import { useEffect, useRef, useState } from "react";

const topics = [
  {
    title: "Lost item",
    description: "Left something in a ride.",
    icon: "hexagon",
  },
  {
    title: "Fare",
    description: "Understand a price or charge.",
    icon: "sheet",
  },
  {
    title: "Service",
    description: "Something about how a ride went.",
    icon: "clock",
  },
  {
    title: "Accessibility",
    description: "Assistance needs or concerns.",
    icon: "plus",
  },
  {
    title: "Non-emergency support",
    description: "Anything else, non-urgent.",
    icon: "info",
  },
];

function TopicIcon({ type }: { type: string }) {
  const iconProps = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  };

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

  if (type === "plus") {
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
        d="M12 7.5V13"
        stroke="#2457FF"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <circle
        cx="12"
        cy="16.5"
        r="1"
        fill="#2457FF"
      />
    </svg>
  );
}

export default function Topics() {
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
      className="w-full bg-white py-12 sm:py-16 lg:py-20"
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
            BROWSE BY TOPIC
          </p>

          <h2 className="max-w-[560px] text-3xl font-bold leading-tight text-[#102A5C] sm:text-4xl">
            Five places to start
          </h2>

          <p className="max-w-[620px] text-sm font-normal leading-6 text-[#525252] sm:text-base">
            Launch topics only — each one routes to its approved,
            source-backed destination.
          </p>
        </div>

        {/* Topic Cards */}
        <div className="grid w-full grid-cols-1 gap-4 pt-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {topics.map((topic, index) => (
            <div
              key={topic.title}
              className={`group flex min-h-[190px] w-full flex-col items-start gap-1.5 rounded-2xl border border-[#E8D98A] bg-white px-4 py-5 transition-all duration-700 ease-out hover:-translate-y-2 hover:border-[#F5A623] hover:shadow-[0_16px_40px_-24px_rgba(245,166,35,0.5)] ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              style={{
                transitionDelay: `${150 + index * 100}ms`,
              }}
            >
              {/* Icon */}
              <div className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#F0F0F0] transition-transform duration-300 group-hover:scale-110">
                <TopicIcon type={topic.icon} />
              </div>

              {/* Title */}
              <h3 className="pt-1.5 text-sm font-bold leading-5 text-[#102A5C] transition-colors duration-300 group-hover:text-[#2457FF]">
                {topic.title}
              </h3>

              {/* Description */}
              <p className="text-xs font-normal leading-4 text-[#525252] sm:text-sm">
                {topic.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}