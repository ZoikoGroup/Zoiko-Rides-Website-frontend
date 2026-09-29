"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const flows = [
  {
    title: "Lost an item?",
    description:
      "Go straight to the dedicated Lost Item flow — built for this, with no duplicate steps.",
    action: "Go to Lost item →",
    href: "/lost-item",
    icon: "hexagon",
  },
  {
    title: "Payment or charge issue?",
    description:
      "Payments handles charges, methods and receipts directly — never recalculated here.",
    action: "Go to Payments →",
    href: "/payments",
    icon: "sheet",
  },
  {
    title: "Ride didn't go as planned?",
    description:
      "Cancellations and failed rides get an automatic remedy check before general support.",
    action: "Check rebooking options →",
    href: "/report-an-issue",
    icon: "clock",
  },
];

function FlowIcon({ type }: { type: string }) {
  return (
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F0F0F0]">
      {type === "hexagon" && (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7.5 4.5H16.5L21 12L16.5 19.5H7.5L3 12L7.5 4.5Z"
            stroke="#F5A623"
            strokeWidth="1.7"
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
          <circle cx="12" cy="12" r="1" fill="#F5A623" />
        </svg>
      )}
    </div>
  );
}

export default function DedicatedFlow() {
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
      className="w-full bg-[#F5F5F5] py-12 sm:py-16 lg:py-20"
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
            SOME ISSUES HAVE THEIR OWN PLACE
          </p>

          <h2 className="max-w-[560px] text-3xl font-bold leading-tight text-[#102A5C] sm:text-4xl">
            Handled better by a dedicated flow
          </h2>

          <p className="max-w-[620px] text-sm font-normal leading-6 text-[#525252] sm:text-base">
            These issues get specialized handling — not a duplicate process
            inside general support.
          </p>
        </div>

        {/* Cards */}
        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {flows.map((flow, index) => (
            <div
              key={flow.title}
              className={`group flex w-full flex-col items-start rounded-[20px] border border-[#E8D98A] bg-white p-6 transition-all duration-700 ease-out hover:-translate-y-2 hover:border-[#F5A623] hover:shadow-[0_16px_40px_-24px_rgba(245,166,35,0.5)] ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              style={{
                transitionDelay: `${150 + index * 120}ms`,
              }}
            >
              {/* Icon */}
              <div className="transition-transform duration-300 group-hover:scale-110">
                <FlowIcon type={flow.icon} />
              </div>

              {/* Title */}
              <h3 className="pt-[5px] text-base font-bold leading-6 text-[#102A5C] transition-colors duration-300 group-hover:text-[#2457FF]">
                {flow.title}
              </h3>

              {/* Description */}
              <p className="pb-2.5 text-xs font-normal leading-5 text-[#525252] sm:text-sm">
                {flow.description}
              </p>

              {/* Action */}
              <Link
                href={flow.href}
                className="text-left text-xs font-bold leading-5 text-[#2457FF] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#1744D1]"
              >
                {flow.action}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}