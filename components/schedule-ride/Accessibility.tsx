"use client";

import { useEffect, useRef, useState } from "react";

const requirements = [
  "Wheelchair-accessible vehicle, requested in advance",
  "Assistance requirements can apply per booking or to your saved profile",
  "If capability isn't available for your window, we show approved alternatives",
];

export default function Accessibility() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-stone-100 font-['Space_Grotesk']"
    >
      <div className="mx-auto flex w-full max-w-[1440px] justify-center px-6 py-16 sm:px-8 sm:py-20 lg:px-16 xl:px-24">
        <div
          className={`flex w-full max-w-[1160px] flex-col overflow-hidden rounded-2xl border border-stone-300 transition-all duration-1000 ease-out lg:flex-row ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
        >
          {/* Content */}
          <div className="flex w-full flex-col justify-center px-6 py-10 sm:px-8 lg:w-[55%] lg:px-10 xl:px-12">
            <div className="max-w-[550px]">
              {/* Eyebrow */}
              <p className="text-xs font-semibold uppercase tracking-tight text-blue-600">
                ACCESSIBILITY &amp; ASSISTANCE
              </p>

              {/* Heading */}
              <h2 className="mt-3 max-w-[510px] text-3xl font-bold leading-10 text-neutral-900 sm:text-4xl">
                Requirements that shape your options
              </h2>

              {/* Intro */}
              <p className="mt-3 max-w-[547px] text-base font-normal leading-6 text-gray-600">
                Tell us what you need before you confirm, so it&apos;s matched
                against real capability — not added as an afterthought.
              </p>

              {/* Description */}
              <p className="mt-7 max-w-[532px] text-base font-normal leading-6 text-gray-600">
                Add accessibility or assistance requirements any time before
                booking. They&apos;re checked against available vehicles and
                drivers for your specific trip, and can be saved to your
                profile for next time.
              </p>

              {/* Requirements */}
              <div className="mt-6 flex flex-col gap-3.5">
                {requirements.map((requirement, index) => (
                  <div
                    key={requirement}
                    className={`flex items-start gap-3 transition-all duration-700 ease-out ${
                      visible
                        ? "translate-x-0 opacity-100"
                        : "translate-x-6 opacity-0"
                    }`}
                    style={{
                      transitionDelay: visible
                        ? `${300 + index * 120}ms`
                        : "0ms",
                    }}
                  >
                    <CheckIcon />

                    <p className="text-sm font-normal leading-5 text-neutral-900">
                      {requirement}
                    </p>
                  </div>
                ))}
              </div>

              {/* Button */}
              <button
                type="button"
                className="mt-7 rounded-full border border-neutral-900 px-6 py-3.5 text-base font-semibold leading-6 text-neutral-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-neutral-900 hover:text-white hover:shadow-md active:translate-y-0"
              >
                Add assistance requirements
              </button>

              {/* Note */}
              <p className="mt-4 text-xs font-normal leading-5 text-zinc-400">
                Availability of accessible vehicles varies by market and
                current supply.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="group w-full overflow-hidden bg-stone-100 lg:w-[45%]">
            <img
              src="/images/schedule-ride/accessibility.png"
              alt="Accessibility and assistance"
              className="h-full min-h-[380px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02] sm:min-h-[480px] lg:min-h-[645px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function CheckIcon() {
  return (
    <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center">
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M3 8.2L6.1 11L13 4.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-blue-600"
        />
      </svg>
    </span>
  );
}