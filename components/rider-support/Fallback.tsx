"use client";

import { useEffect, useRef, useState } from "react";

const issues = [
  {
    title: "Ride search isn't working",
    description:
      "You can still continue without a matched trip — nothing here is a dead end.",
    icon: "info",
    highlighted: false,
  },
  {
    title: "Submission status unclear",
    description:
      "We check what actually happened before letting you resend — never a duplicate request.",
    icon: "info",
    highlighted: true,
  },
  {
    title: "Your session expired",
    description:
      "Sign in again — your selected issue is preserved where it's safe to do so.",
    icon: "lock",
    highlighted: false,
  },
  {
    title: "This isn't loading right",
    description:
      "Help centre, Contact and Safety stay reachable — even without JavaScript.",
    icon: "info",
    highlighted: true,
  },
];

function IssueIcon({ type }: { type: string }) {
  if (type === "lock") {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="5"
          y="10"
          width="14"
          height="10"
          rx="2"
          stroke="#F5A623"
          strokeWidth="1.7"
        />

        <path
          d="M8 10V7.5C8 5.29 9.79 3.5 12 3.5C14.21 3.5 16 5.29 16 7.5V10"
          stroke="#F5A623"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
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
        d="M12 7.5V13"
        stroke="#F5A623"
        strokeWidth="1.7"
        strokeLinecap="round"
      />

      <circle
        cx="12"
        cy="16.5"
        r="1"
        fill="#F5A623"
      />
    </svg>
  );
}

export default function Fallback() {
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
        threshold: 0.15,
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
      <div className="mx-auto flex w-full max-w-[1760px] flex-col items-start gap-8 px-5 sm:px-8 lg:gap-10 lg:px-16 xl:px-36">

        {/* Heading */}
        <div
          className={`flex w-full flex-col items-start gap-3 transition-all duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold leading-5 tracking-tight text-[#707070]">
            IF SOMETHING&apos;S NOT WORKING
          </p>

          <h2 className="max-w-[560px] text-3xl font-bold leading-tight text-[#102A5C] sm:text-4xl">
            Support stays usable, even then
          </h2>
        </div>

        {/* 2 Column Layout */}
        <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
          {issues.map((issue, index) => (
            <div
              key={issue.title}
              className={`group flex min-h-[96px] w-full items-start gap-3.5 rounded-2xl border p-5 transition-all duration-700 ease-out hover:-translate-y-1 hover:shadow-[0_12px_30px_-22px_rgba(16,42,92,0.4)] ${
                issue.highlighted
                  ? "border-transparent bg-[#F4F4F4]"
                  : "border-[#E8D98A] bg-white"
              } ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
              style={{
                transitionDelay: `${100 + index * 100}ms`,
              }}
            >
              {/* Icon */}
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F5F5F5] transition-transform duration-300 group-hover:scale-110">
                <IssueIcon type={issue.icon} />
              </div>

              {/* Content */}
              <div className="flex min-w-0 flex-1 flex-col items-start gap-1">
                <h3 className="text-sm font-bold leading-5 text-[#102A5C] transition-colors duration-300 group-hover:text-[#2457FF]">
                  {issue.title}
                </h3>

                <p className="text-xs font-normal leading-5 text-[#525252] sm:text-sm">
                  {issue.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}