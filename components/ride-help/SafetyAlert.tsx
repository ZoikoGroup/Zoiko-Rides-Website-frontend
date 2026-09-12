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
      className="w-full border-t border-b border-[#F5A623]/30 bg-[linear-gradient(88deg,#3B2105_0%,#17110F_48%,#111A30_100%)] py-8"
    >
      <div
        className={`mx-auto flex w-full max-w-[1760px] flex-wrap content-center items-center justify-between px-5 transition-all duration-700 ease-out sm:px-8 md:px-12 lg:px-16 xl:px-36 ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-8 opacity-0"
        }`}
      >
        {/* Left Content */}
        <div className="flex items-start justify-start gap-4">
          {/* Warning Icon */}
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F5A623]/15">
            <div className="relative h-5 w-5 overflow-hidden">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 8.25V13"
                  stroke="#F5A623"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                <path
                  d="M12 2.71L21.5 19.5H2.5L12 2.71Z"
                  stroke="#F5A623"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />

                <circle
                  cx="12"
                  cy="16.5"
                  r="1"
                  fill="#F5A623"
                />
              </svg>
            </div>
          </div>

          {/* Text */}
          <div className="flex min-w-0 flex-col items-start justify-start gap-1 md:min-w-[540px]">
            <div className="flex w-full flex-col items-start justify-start">
              <h3 className="font-['Space_Grotesk'] text-lg font-bold leading-6 text-white">
                Need urgent safety help?
              </h3>
            </div>

            <div className="w-full max-w-[540px]">
              <p className="font-['Inter'] text-sm font-normal leading-5 text-[#F2B866]">
                This routes straight to Safety / SOS — independent of Help, and
                reachable even if
                <br />
                search or support is degraded.
              </p>
            </div>
          </div>
        </div>

        {/* Button */}
        <button
          type="button"
          className="flex shrink-0 items-center justify-center rounded-[999px] bg-[#F5A623] px-6 py-3.5 font-['Inter'] text-base font-bold leading-5 text-[#382000] outline outline-1 outline-offset-[-1px] outline-black/0"
        >
          Urgent safety help
        </button>
      </div>
    </section>
  );
}