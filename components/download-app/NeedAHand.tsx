"use client";

import { useEffect, useRef, useState } from "react";

const supportItems = [
  {
    title: "Wrong platform suggested",
    description:
      "Just tap the other platform button above — nothing is locked in.",
  },
  {
    title: "Store listing unavailable",
    description:
      "We'll say so plainly and point you to the web version instead — no dead ends.",
  },
  {
    title: "Link doesn't open the app",
    description:
      "You'll be offered the store page or the option to just stay on the web.",
  },
  {
    title: "QR code won't scan",
    description:
      "Use the platform buttons instead — the QR is a shortcut, never a requirement.",
  },
];

export default function NeedAHand() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(section);
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-stone-100 py-20"
    >
      <div className="mx-auto flex w-full max-w-[1760px] flex-col gap-12 px-6 sm:px-10 lg:px-20 xl:px-36">

        {/* Header */}
        <div
          className={`flex w-full flex-col items-start gap-3.5 transition-all duration-700 ease-out motion-reduce:transition-none ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          {/* Label */}
          <div className="flex w-full flex-col items-start">
            <div className="font-['Space_Grotesk'] text-xs font-semibold leading-5 tracking-tight text-zinc-500">
              NEED A HAND?
            </div>
          </div>

          {/* Heading */}
          <div className="flex w-full max-w-[560px] flex-col items-start">
            <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-10 text-zinc-900 sm:text-4xl">
              If something doesn&apos;t work
            </h2>
          </div>
        </div>

        {/* 2 Columns */}
        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          {supportItems.map((item, index) => (
            <div
              key={item.title}
              className={`group flex w-full items-start gap-3.5 rounded-[10px] bg-white px-5 py-4 outline outline-1 outline-offset-[-1px] outline-stone-200 transition-all duration-700 ease-out hover:-translate-y-0.5 hover:shadow-sm motion-reduce:transition-none ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              style={{
                transitionDelay: `${150 + index * 120}ms`,
              }}
            >
              {/* Icon */}
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-100 transition-transform duration-300 group-hover:scale-105">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4 w-4 text-yellow-700"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {/* Circle */}
                  <circle
                    cx="12"
                    cy="12"
                    r="9"
                  />

                  {/* ! */}
                  <path d="M12 7.5V13" />

                  <circle
                    cx="12"
                    cy="16.5"
                    r="0.7"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </div>

              {/* Text */}
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <h3 className="font-['Space_Grotesk'] text-sm font-bold leading-5 text-zinc-900">
                  {item.title}
                </h3>

                <p className="font-['Space_Grotesk'] text-xs font-normal leading-5 text-zinc-600">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}