"use client";

import { useEffect, useRef, useState } from "react";

export default function SafetyAlert() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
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
      className="w-full bg-[#0B1730] py-10 sm:py-12 lg:py-14"
    >
      <div
        className={`mx-auto flex w-full max-w-[1760px] flex-col gap-6 px-5 transition-all duration-700 ease-out sm:px-8 md:flex-row md:items-center md:justify-between lg:px-16 xl:px-36 ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-8 opacity-0"
        }`}
      >
        {/* Left Content */}
        <div className="flex min-w-0 items-start gap-4">
          {/* Warning Icon */}
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F5A623]/15 transition-transform duration-300 hover:scale-105">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 3.5L21 19.5H3L12 3.5Z"
                stroke="#F5A623"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M12 9V13.5"
                stroke="#F5A623"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle
                cx="12"
                cy="16.5"
                r="1"
                fill="#F5A623"
              />
            </svg>
          </div>

          {/* Text */}
          <div className="flex min-w-0 flex-col gap-1">
            <h3 className="text-lg font-bold leading-6 text-white">
              Need urgent safety help?
            </h3>

            <p className="max-w-[540px] text-sm font-normal leading-5 text-[#F2B866]">
              This routes straight to Safety / SOS — independent of Help, and
              reachable even if search or support is degraded.
            </p>
          </div>
        </div>

        {/* Button */}
        <button
          type="button"
          className="w-full shrink-0 rounded-full bg-[#F5A623] px-6 py-3.5 text-center text-base font-bold text-[#382000] transition-all duration-300 hover:-translate-y-1 hover:bg-[#FFB52E] hover:shadow-[0_10px_30px_-12px_rgba(245,166,35,0.7)] active:translate-y-0 md:w-auto"
        >
          Urgent safety help
        </button>
      </div>
    </section>
  );
}