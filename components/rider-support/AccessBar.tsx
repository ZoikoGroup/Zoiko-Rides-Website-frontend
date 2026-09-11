"use client";

import { useEffect, useRef, useState } from "react";

const items = [
  {
    icon: "plus",
    text: "Fully usable by keyboard, with visible focus throughout.",
  },
  {
    icon: "location",
    text: "Reflows cleanly at 400% zoom, no horizontal scroll at 320px.",
  },
  {
    icon: "lock",
    text: "No case status or SLA claims — status is always factual, never invented.",
  },
  {
    icon: "tick",
    text: "Status shown with text and icons — never color alone.",
  },
];

function AccessIcon({ type }: { type: string }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  };

  if (type === "plus") {
    return (
      <svg {...common}>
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

  if (type === "location") {
    return (
      <svg {...common}>
        <path
          d="M12 20C12 20 18 14.8 18 9.5C18 6.19 15.31 3.5 12 3.5C8.69 3.5 6 6.19 6 9.5C6 14.8 12 20 12 20Z"
          stroke="#2457FF"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <circle
          cx="12"
          cy="9.5"
          r="2"
          stroke="#2457FF"
          strokeWidth="1.7"
        />
      </svg>
    );
  }

  if (type === "lock") {
    return (
      <svg {...common}>
        <rect
          x="5"
          y="10"
          width="14"
          height="10"
          rx="2"
          stroke="#2457FF"
          strokeWidth="1.7"
        />
        <path
          d="M8 10V7.5C8 5.29 9.79 3.5 12 3.5C14.21 3.5 16 5.29 16 7.5V10"
          stroke="#2457FF"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg {...common}>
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

export default function AccessBar() {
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
        threshold: 0.2,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full border-y border-[#E8D98A] bg-white py-10 sm:py-14 lg:py-20"
    >
      <div
        className={`mx-auto w-full max-w-[1010px] rounded-2xl border border-[#E5E7EB] bg-white p-5 transition-all duration-700 ease-out sm:p-6 lg:p-8 ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-8 opacity-0"
        }`}
      >
        <div className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <div
              key={item.text}
              className={`group flex min-h-[100px] flex-col items-start gap-2.5 px-4 py-3 transition-all duration-500 sm:px-5 ${
                index < 3
                  ? "lg:border-r lg:border-[#D6D3D1]"
                  : ""
              } ${
                index % 2 === 0
                  ? "sm:border-r sm:border-[#D6D3D1] lg:border-r"
                  : "sm:border-r-0"
              } ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0"
              }`}
              style={{
                transitionDelay: `${150 + index * 100}ms`,
              }}
            >
              {/* Icon */}
              <div className="flex h-5 w-5 items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <AccessIcon type={item.icon} />
              </div>

              {/* Text */}
              <p className="max-w-[190px] text-xs font-normal leading-5 text-[#525252] transition-colors duration-300 group-hover:text-[#102A5C]">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}