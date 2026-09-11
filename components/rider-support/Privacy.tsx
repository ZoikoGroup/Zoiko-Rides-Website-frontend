"use client";

import { useEffect, useRef, useState } from "react";

const privacyItems = [
  {
    title: "No precise history shown",
    description:
      "Past locations, full payment details and raw trip IDs stay out of this flow.",
    icon: "shield",
  },
  {
    title: "Free text is optional",
    description:
      "If you add detail, we'll remind you not to include passwords or card numbers.",
    icon: "info",
  },
  {
    title: "Accessibility data, handled carefully",
    description:
      "Treated as sensitive-personal information and shared only for the purpose you gave it.",
    icon: "tick",
  },
];

function PrivacyIcon({ type }: { type: string }) {
  if (type === "shield") {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 3.5L19 6V11.5C19 16.1 16.1 19.3 12 20.5C7.9 19.3 5 16.1 5 11.5V6L12 3.5Z"
          stroke="#2457FF"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (type === "info") {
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
        stroke="#2457FF"
        strokeWidth="1.7"
      />
      <path
        d="M7.8 12.2L10.5 15L16.5 9"
        stroke="#2457FF"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Privacy() {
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
      <div className="mx-auto flex w-full max-w-[1760px] flex-col items-start gap-8 px-5 sm:px-8 lg:gap-10 lg:px-16 xl:px-36">

        {/* Heading */}
        <div
          className={`flex w-full flex-col items-start gap-3 transition-all duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold leading-5 tracking-tight text-[#707070]">
            PRIVACY BY RESTRAINT
          </p>

          <h2 className="max-w-[560px] text-3xl font-bold leading-tight text-[#102A5C] sm:text-4xl">
            We ask for less, on purpose
          </h2>
        </div>

        {/* Cards */}
        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {privacyItems.map((item, index) => (
            <div
              key={item.title}
              className={`group flex w-full flex-col items-start gap-1.5 rounded-2xl border border-[#E8D98A] bg-white p-5 transition-all duration-700 ease-out hover:-translate-y-2 hover:border-[#F5A623] hover:shadow-[0_16px_40px_-24px_rgba(245,166,35,0.45)] ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              style={{
                transitionDelay: `${150 + index * 120}ms`,
              }}
            >
              {/* Icon */}
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F0F0F0] transition-transform duration-300 group-hover:scale-110">
                <PrivacyIcon type={item.icon} />
              </div>

              {/* Title */}
              <h3 className="pt-1.5 text-sm font-bold leading-5 text-[#102A5C] transition-colors duration-300 group-hover:text-[#2457FF]">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-xs font-normal leading-5 text-[#525252] sm:text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}