"use client";

import { useEffect, useRef, useState } from "react";

const issues = [
  {
    title: "Ride or service issue",
    description: "Something about how a trip went.",
    icon: "clock",
  },
  {
    title: "Fare question",
    description: "Understanding a price or charge.",
    icon: "sheet",
  },
  {
    title: "Accessibility / assistance",
    description: "Assistance requirements or an accessibility concern.",
    icon: "plus",
  },
  {
    title: "Lost item",
    description: "Left something behind in a ride.",
    icon: "hexagon",
  },
  {
    title: "Payment issue",
    description: "A charge, method or receipt problem.",
    icon: "payment",
  },
  {
    title: "Cancellation / failed ride / rebooking",
    description: "A trip that didn't go as planned.",
    icon: "info",
  },
  {
    title: "Something else (non-emergency)",
    description:
      "Not seeing your issue? Start here and we'll help route it.",
    icon: "info",
  },
];

function IssueIcon({ type }: { type: string }) {
  return (
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F0F0F0] transition-transform duration-300 group-hover:scale-110">
      {type === "clock" && (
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
            stroke="#F5A623"
            strokeWidth="1.7"
          />
          <path
            d="M12 7.5V12L15 14"
            stroke="#F5A623"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}

      {type === "sheet" && (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="4"
            y="3.5"
            width="16"
            height="17"
            rx="2"
            stroke="#F5A623"
            strokeWidth="1.7"
          />
          <path
            d="M7.5 8H16.5M7.5 12H16.5M7.5 16H13"
            stroke="#F5A623"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      )}

      {type === "plus" && (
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
            stroke="#F5A623"
            strokeWidth="1.7"
          />
          <path
            d="M12 8V16M8 12H16"
            stroke="#F5A623"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      )}

      {type === "hexagon" && (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7.5 4.5L16.5 4.5L21 12L16.5 19.5H7.5L3 12L7.5 4.5Z"
            stroke="#F5A623"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      )}

      {type === "payment" && (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="3.5"
            y="5"
            width="17"
            height="14"
            rx="2"
            stroke="#F5A623"
            strokeWidth="1.7"
          />
          <path
            d="M3.5 9H20.5"
            stroke="#F5A623"
            strokeWidth="1.7"
          />
          <path
            d="M7 14H11"
            stroke="#F5A623"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      )}

      {type === "info" && (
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
            stroke="#F5A623"
            strokeWidth="1.7"
          />
          <path
            d="M12 10.5V16"
            stroke="#F5A623"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="12" cy="7.5" r="1" fill="#F5A623" />
        </svg>
      )}
    </div>
  );
}

export default function Help() {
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
        rootMargin: "0px 0px -60px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1760px] px-5 sm:px-8 lg:px-16 xl:px-36">

        {/* Heading */}
        <div
          className={`mb-8 transition-all duration-700 ease-out sm:mb-10 lg:mb-12 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="mb-3 text-xs font-semibold leading-5 tracking-tight text-[#707070]">
            CHOOSE WHAT YOU NEED HELP WITH
          </p>

          <h2 className="mb-3 max-w-[520px] text-3xl font-bold leading-tight text-[#102A5C] sm:text-4xl lg:text-[40px] lg:leading-[48px]">
            What&apos;s this about?
          </h2>

          <p className="max-w-[620px] text-sm font-normal leading-6 text-[#525252] sm:text-base">
            Pick the closest match — non-emergency issues only. We&apos;ll
            only ask what&apos;s actually relevant next.
          </p>
        </div>

        {/* Issue Cards */}
        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {issues.map((issue, index) => (
            <div
              key={issue.title}
              className={`group w-full cursor-pointer rounded-2xl border border-[#E8D98A] bg-white p-5 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-[#F5A623] hover:shadow-[0_12px_30px_rgba(16,42,92,0.08)] active:translate-y-0 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 90}ms` : "0ms",
              }}
            >
              <IssueIcon type={issue.icon} />

              <h3 className="pt-4 text-base font-bold leading-6 text-[#102A5C] transition-colors duration-300 group-hover:text-[#F5A623]">
                {issue.title}
              </h3>

              <p className="mt-1 text-xs font-normal leading-5 text-[#525252] transition-colors duration-300 group-hover:text-[#404040] sm:text-sm">
                {issue.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}