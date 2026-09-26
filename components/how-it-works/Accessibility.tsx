"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const features = [
  {
    title: "Mobility & equipment",
    description: "Matched against real capability data for your trip.",
    icon: "plus",
  },
  {
    title: "Service animals",
    description: "Declared where supported, per current policy.",
    icon: "location",
  },
  {
    title: "Communication preferences",
    description: "Set how you'd like your driver to reach you.",
    icon: "question",
  },
  {
    title: "If it's not available",
    description: "Clear next steps if a capability can't be matched.",
    icon: "alert",
  },
];

function FeatureIcon({ type }: { type: string }) {
  if (type === "plus") {
    return (
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="14"
          cy="14"
          r="11"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <path
          d="M14 8.5V19.5M8.5 14H19.5"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === "location") {
    return (
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M14 24C14 24 22 16.8 22 10.5C22 6.08 18.42 2.5 14 2.5C9.58 2.5 6 6.08 6 10.5C6 16.8 14 24 14 24Z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <circle
          cx="14"
          cy="10.5"
          r="2.8"
          stroke="currentColor"
          strokeWidth="2.2"
        />
      </svg>
    );
  }

  if (type === "question") {
    return (
      <svg
        width="30"
        height="30"
        viewBox="0 0 30 30"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M6 15C6 10.03 10.03 6 15 6C19.97 6 24 10.03 24 15"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        <path
          d="M11.8 11.5C12.15 9.95 13.35 9 15 9C16.9 9 18.2 10.2 18.2 11.85C18.2 13.25 17.35 14.1 16.05 14.85C15.1 15.4 14.7 16.1 14.7 17.2"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        <circle
          cx="14.7"
          cy="20.3"
          r="1.2"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="14"
        cy="14"
        r="11"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <path
        d="M14 8.5V15.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle
        cx="14"
        cy="19"
        r="1.3"
        fill="currentColor"
      />
    </svg>
  );
}

export default function Accessibility() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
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

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-hidden bg-stone-100 py-20 font-['Space_Grotesk'] sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1760px] px-5 sm:px-8 lg:px-16 xl:px-36">

        {/* Section Heading */}
        <div
          className={`transition-all duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold uppercase leading-5 tracking-tight text-zinc-500">
            Accessibility
          </p>

          <h2 className="mt-3.5 max-w-[600px] text-3xl font-bold leading-[1.08] tracking-tight text-zinc-900 sm:text-4xl lg:text-[46px]">
            Assistance, matched to your trip
          </h2>
        </div>

        {/* Main Card */}
        <div
          className={`mt-10 grid rounded-[20px] border border-stone-200 bg-white p-6 transition-all duration-700 ease-out sm:p-8 lg:grid-cols-2 lg:gap-12 lg:px-10 lg:py-12 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
        >

          {/* Left Content */}
          <div className="flex flex-col justify-center">

            <p className="max-w-[620px] text-sm font-normal leading-6 text-zinc-600 sm:text-base">
              Where supported, you can declare assistance requirements — like
              wheelchair access or a service animal — and we&apos;ll match them
              against real vehicle, driver and fleet capability, not a single
              checkbox.
            </p>

            <p className="mt-6 max-w-[620px] text-sm font-normal leading-6 text-zinc-600 sm:text-base">
              You can also set communication preferences for how your driver
              reaches you. What&apos;s actually available depends on your trip and
              market — we&apos;ll always show you clearly what&apos;s supported before
              you book.
            </p>

            <div className="mt-7">
              <Link
                href="/ride-options"
                className="inline-block rounded-full bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-600/25 active:translate-y-0 sm:text-base"
              >
                Ride options
              </Link>
            </div>
          </div>

          {/* Right - 2x2 Boxes */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-0">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className={`group rounded-[10px] border border-stone-200 bg-white p-4 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_12px_30px_-20px_rgba(36,87,255,0.35)] ${
                  visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
                style={{
                  transitionDelay: `${index * 120}ms`,
                }}
              >

                {/* Icon */}
                <div className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-emerald-50 text-blue-600 transition-all duration-300 group-hover:scale-105 group-hover:bg-emerald-100">
                  <FeatureIcon type={feature.icon} />
                </div>

                {/* Title */}
                <h3 className="mt-3 text-sm font-bold leading-5 text-zinc-900">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="mt-1 text-xs font-normal leading-5 text-zinc-600">
                  {feature.description}
                </p>

              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}