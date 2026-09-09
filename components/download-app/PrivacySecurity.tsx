"use client";

import { useEffect, useRef, useState } from "react";

const privacyItems = [
  {
    title: "Verified destinations only",
    description: (
      <>
        Every platform link and QR code points to an
        <br className="hidden sm:block" />
        approved, current Zoiko Rides or app-store
        <br className="hidden sm:block" />
        address — nothing else.
      </>
    ),
    icon: "shield",
  },
  {
    title: "No private data in the link",
    description: (
      <>
        QR codes and app links never carry your account,
        <br className="hidden sm:block" />
        trip, location or payment details.
      </>
    ),
    icon: "lock",
  },
  {
    title: "No sign-in required here",
    description: (
      <>
        You can view platform options and continue to
        <br className="hidden sm:block" />
        the app or store without logging in first.
      </>
    ),
    icon: "clock",
  },
];

export default function PrivacySecurity() {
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
      className="w-full bg-white py-20"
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
              PRIVACY &amp; SECURITY
            </div>
          </div>

          {/* Heading */}
          <div className="flex w-full max-w-[560px] flex-col items-start">
            <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-10 text-zinc-900 sm:text-4xl">
              Where this link actually takes you
            </h2>
          </div>
        </div>

        {/* Privacy & Security Items */}
        <div className="grid w-full grid-cols-1 items-start gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {privacyItems.map((item, index) => (
            <div
              key={item.title}
              className={`group flex min-h-20 w-full items-start gap-3 transition-all duration-700 ease-out motion-reduce:transition-none ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              style={{
                transitionDelay: `${150 + index * 120}ms`,
              }}
            >
              {/* Icon Container */}
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-emerald-50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:shadow-sm">

                {/* Shield */}
                {item.icon === "shield" && (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-4 w-4 text-blue-600 transition-transform duration-300 group-hover:scale-110"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 3.5L19 6.3V11.2C19 15.7 16.3 19 12 20.7C7.7 19 5 15.7 5 11.2V6.3L12 3.5Z" />
                    <path d="M9 12L11.2 14.2L15.2 10.2" />
                  </svg>
                )}

                {/* Lock */}
                {item.icon === "lock" && (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-4 w-4 text-blue-600 transition-transform duration-300 group-hover:scale-110"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect
                      x="5"
                      y="10"
                      width="14"
                      height="10"
                      rx="2"
                    />
                    <path d="M8 10V7.5C8 5.3 9.8 3.5 12 3.5C14.2 3.5 16 5.3 16 7.5V10" />
                    <path d="M12 14V16" />
                  </svg>
                )}

                {/* Clock */}
                {item.icon === "clock" && (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-4 w-4 text-blue-600 transition-transform duration-300 group-hover:scale-110"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7V12L15 14" />
                  </svg>
                )}

              </div>

              {/* Text */}
              <div className="flex min-w-0 flex-1 flex-col">
                <h3 className="font-['Space_Grotesk'] text-sm font-bold leading-5 text-zinc-900 transition-colors duration-300 group-hover:text-zinc-700">
                  {item.title}
                </h3>

                <p className="mt-1.5 font-['Space_Grotesk'] text-xs font-normal leading-5 text-zinc-600">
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