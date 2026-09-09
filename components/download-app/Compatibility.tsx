"use client";

import { useEffect, useRef, useState } from "react";

const compatibilityItems = [
  {
    title: "Device support",
    description: (
      <>
        Minimum OS and device requirements are shown
        <br className="hidden sm:block" />
        here only once confirmed — we don&apos;t guess a
        <br className="hidden sm:block" />
        version number.
      </>
    ),
    icon: "mobile",
  },
  {
    title: "Regional availability",
    description: (
      <>
        Being able to download the app doesn&apos;t guarantee
        <br className="hidden sm:block" />
        ride service in your area — check Locations for that.
      </>
    ),
    icon: "globe",
  },
  {
    title: "Not sure?",
    description: (
      <>
        If compatibility isn&apos;t listed for your device yet, our
        <br className="hidden sm:block" />
        support team can help you check.
      </>
    ),
    icon: "info",
  },
];

export default function Compatibility() {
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
          <div className="flex w-full flex-col items-start">
            <div className="font-['Space_Grotesk'] text-xs font-semibold leading-5 tracking-tight text-zinc-500">
              COMPATIBILITY
            </div>
          </div>

          <div className="flex w-full max-w-[560px] flex-col items-start">
            <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-10 text-zinc-900 sm:text-4xl">
              Platform, region &amp; support
            </h2>
          </div>
        </div>

        {/* Cards */}
        <div className="flex w-full flex-col gap-9">
          <div className="grid w-full grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
            {compatibilityItems.map((item, index) => (
              <div
                key={item.title}
                className={`group w-full rounded-2xl bg-white p-5 outline outline-1 outline-offset-[-1px] outline-stone-200 transition-all duration-700 ease-out hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-10 opacity-0"
                }`}
                style={{
                  transitionDelay: `${150 + index * 120}ms`,
                }}
              >
                {/* Card Header */}
                <div className="flex h-5 w-full items-center gap-2">
                  {/* Icon */}
                  <div
                    className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center text-blue-600 transition-transform duration-300 group-hover:scale-110 ${
                      item.icon === "mobile"
                        ? "scale-[0.95]"
                        : ""
                    }`}
                  >
                    {item.icon === "mobile" && (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-3.5 w-3.5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect
                          x="6"
                          y="2.5"
                          width="12"
                          height="19"
                          rx="2"
                        />
                        <path d="M10 18.5h4" />
                      </svg>
                    )}

                    {item.icon === "globe" && (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-3.5 w-3.5"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="M3 12h18" />
                        <path d="M12 3c2.4 2.5 3.6 5.5 3.6 9s-1.2 6.5-3.6 9" />
                        <path d="M12 3c-2.4 2.5-3.6 5.5-3.6 9s1.2 6.5 3.6 9" />
                      </svg>
                    )}

                    {item.icon === "info" && (
                      <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full border border-blue-600 font-['Space_Grotesk'] text-[9px] font-bold leading-none text-blue-600">
                        !
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <div className="font-['Space_Grotesk'] text-sm font-bold leading-5 text-zinc-900">
                    {item.title}
                  </div>
                </div>

                {/* Description */}
                <div className="mt-2 flex w-full flex-col items-start">
                  <p className="font-['Space_Grotesk'] text-xs font-normal leading-5 text-zinc-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}