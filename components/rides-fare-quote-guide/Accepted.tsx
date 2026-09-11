"use client";

import { useEffect, useRef, useState } from "react";

const acceptedPoints = [
  "Pricing-policy and product version in effect",
  "Currency and passenger total",
  "Tax and fee basis applied",
  "Expiry and integrity reference",
];

export default function Accepted() {
  const sectionRef = useRef<HTMLElement>(null);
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
        threshold: 0.15,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`overflow-hidden px-5 py-12 transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-16 xl:px-0 ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto w-full max-w-[1160px]">
        <div className="rounded-[20px] bg-[#101827] px-6 py-8 sm:px-8 sm:py-10 lg:px-10">
          <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-9">
            
            {/* LEFT CONTENT */}
            <div className="flex flex-col items-start gap-6">
              <p className="text-xs font-semibold leading-5 tracking-tight text-indigo-300">
                ONCE YOU ACCEPT
              </p>

              <div className="flex flex-col items-start gap-3">
                <h2 className="max-w-[454px] text-3xl font-bold leading-9 tracking-tight text-white sm:text-4xl">
                  The accepted commercial basis doesn&apos;t move
                </h2>

                <p className="max-w-[500px] text-sm font-normal leading-6 text-slate-300 sm:text-base">
                  Accepting a quote binds a specific set of terms for
                  <br className="hidden sm:block" />
                  your trip. Operational changes — like which driver is
                  <br className="hidden sm:block" />
                  assigned — never rewrite what you agreed to.
                </p>
              </div>
            </div>

            {/* RIGHT CONTENT */}
            <div className="flex flex-col items-start gap-4">
              <div className="flex w-full flex-col gap-3.5">
                {acceptedPoints.map((point, index) => (
                  <div
                    key={point}
                    className="group flex items-start gap-3 transition-transform duration-300 hover:translate-x-1"
                    style={{
                      transitionDelay: `${index * 60}ms`,
                    }}
                  >
                    <span className="mt-0.5 shrink-0 text-sm leading-5 text-emerald-400">
                      ✓
                    </span>

                    <span className="text-sm font-normal leading-5 text-slate-300">
                      {point}
                    </span>
                  </div>
                ))}
              </div>

              {/* NOTE */}
              <div className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-4 transition-all duration-300 hover:bg-white/[0.09]">
                <p className="text-xs font-normal leading-5 text-slate-300">
                  Supply and driver-assignment changes are operational —
                  they don&apos;t alter the
                  <br className="hidden sm:block" />
                  commercial basis you already accepted.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}