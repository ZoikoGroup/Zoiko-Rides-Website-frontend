"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const resources = [
  {
    type: "Guide",
    status: "Current",
    statusStyle: "bg-[#F1F5F9] text-[#22C55E]",
    title: "Adding a delegate to your Business account",
    description:
      "Grant booking permissions to a delegate and set their scope.",
    meta: "Admins",
    subMeta: "Updated recently",
    action: "Read guide →",
    disabled: false,
    href: "/business-employee-travel",
  },
  {
    type: "Video",
    status: "Limited",
    statusStyle: "bg-[#FFF7ED] text-[#F97316]",
    title: "Setting up scheduled team commutes",
    description:
      "Available where scheduled Business travel is supported.",
    meta: "Admins",
    subMeta: "Select markets",
    action: "Watch video →",
    disabled: false,
    href: "/schedule-ride",
  },
  {
    type: "Guide",
    status: "Superseded",
    statusStyle: "bg-[#F1F5F9] text-[#64748B]",
    title: "Legacy billing statement format",
    description:
      "This guide has been replaced by a current version.",
    meta: "Admins",
    subMeta: "",
    action: "View current replacement →",
    disabled: true,
  },
  {
    type: "Guide",
    status: "Sign-in required",
    statusStyle: "bg-[#EFF6FF] text-[#2563EB]",
    title: "Reviewing your organization's approval queue",
    description:
      "Account-specific — continue in your Business console.",
    meta: "Admins",
    subMeta: "",
    action: "Business sign in →",
    disabled: false,
  },
  {
    type: "Checklist",
    status: "Current",
    statusStyle: "bg-[#F1F5F9] text-[#22C55E]",
    title: "Pre-launch checklist for a new Business account",
    description:
      "Confirm setup steps before inviting your full team.",
    meta: "Admins",
    subMeta: "Get started",
    action: "Open resource →",
    disabled: false,
    href: "/get-started-resources",
  },
  {
    type: "Guide",
    status: "Unavailable",
    statusStyle: "bg-[#F1F5F9] text-[#64748B]",
    title: "Regional program guidance (withdrawn)",
    description:
      "This resource is no longer published for any market.",
    meta: "Withdrawn",
    subMeta: "",
    action: "Browse related current resources →",
    disabled: true,
  },
];

export default function ResourceStates() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#F5F5F4] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1152px]">

        {/* Header */}
        <div
          className={`
            flex flex-col gap-3
            transition-all duration-700 ease-out
            ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }
          `}
        >
          {/* Label */}
          <p className="font-['Inter'] text-xs font-semibold leading-5 tracking-tight text-[#2563EB]">
            RESOURCE CARD
          </p>

          {/* Heading */}
          <h2 className="font-['Inter'] text-3xl font-bold leading-tight text-[#111827] sm:text-4xl sm:leading-10">
            One card format, every state
          </h2>

          {/* Description */}
          <p className="max-w-[915px] font-['Inter'] text-sm font-normal leading-6 text-[#475569] sm:text-base">
            The same component carries current, limited, stale and unavailable
            states so admins always know what they&apos;re looking at.
          </p>
        </div>

        {/* Resource Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource, index) => (
            <article
              key={resource.title}
              className={`
                group
                flex min-h-[265px] flex-col
                rounded-2xl
                border border-[#E5E7EB]
                bg-white
                p-5

                transition-all duration-500 ease-out

                ${
                  resource.disabled
                    ? "opacity-60"
                    : "hover:-translate-y-1 hover:border-[#CBD5E1] hover:shadow-[0_14px_30px_rgba(15,23,42,0.08)]"
                }

                ${
                  visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }
              `}
              style={{
                transitionDelay: visible
                  ? `${150 + index * 100}ms`
                  : "0ms",
              }}
            >
              {/* Top Row */}
              <div className="flex items-start justify-between gap-3">
                <span className="font-['Inter'] text-xs font-semibold uppercase leading-4 tracking-tight text-[#475569]">
                  {resource.type}
                </span>

                <span
                  className={`
                    shrink-0
                    rounded-full
                    px-2.5 py-1
                    font-['Inter']
                    text-xs
                    font-semibold
                    leading-4
                    ${resource.statusStyle}
                  `}
                >
                  {resource.status}
                </span>
              </div>

              {/* Title */}
              <h3 className="mt-4 font-['Inter'] text-base font-bold leading-5 text-[#111827]">
                {resource.title}
              </h3>

              {/* Description */}
              <p className="mt-2 font-['Inter'] text-xs font-normal leading-5 text-[#475569]">
                {resource.description}
              </p>

              {/* Meta */}
              <div className="mt-3 flex flex-wrap items-center gap-2 font-['Inter'] text-xs font-normal leading-4 text-[#475569]">
                <span>{resource.meta}</span>

                {resource.subMeta && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{resource.subMeta}</span>
                  </>
                )}
              </div>

              {/* Action */}
              <div className="mt-auto pt-6">
                {resource.href ? (
                  <Link
                    href={resource.href}
                    className={`
                      inline-flex
                      font-['Inter']
                      text-xs
                      font-semibold
                      leading-5
                      transition-all duration-200
                      ${
                        resource.disabled
                          ? "pointer-events-none text-[#475569]"
                          : "text-[#2563EB] hover:translate-x-1 hover:text-[#1D4ED8]"
                      }
                    `}
                  >
                    {resource.action}
                  </Link>
                ) : (
                  <button
                    type="button"
                    disabled={resource.disabled}
                    className={`
                      font-['Inter']
                      text-xs
                      font-semibold
                      leading-5
                      transition-all duration-200
                      ${
                        resource.disabled
                          ? "cursor-not-allowed text-[#475569]"
                          : "text-[#2563EB] hover:translate-x-1 hover:text-[#1D4ED8]"
                      }
                    `}
                  >
                    {resource.action}
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}