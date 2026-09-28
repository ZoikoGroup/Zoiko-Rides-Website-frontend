"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const rows = [
  {
    priority: "Employees or teams arranging rides",
    startWith: "Employee & team travel",
    why: "Maps to Business booking + user/delegate capabilities.",
    thenConsider: "Travel rules; cost allocation; How it works",
  },
  {
    priority: "Visitors, candidates or other guests",
    startWith: "Guest & visitor transportation",
    why: "Maps to Guest Ride Booking; no app install needed for the passenger.",
    thenConsider: "Scheduled travel; Support",
  },
  {
    priority: "Regular or future planned travel",
    startWith: "Scheduled & recurring transport",
    why: "Maps to scheduled business transport and capacity assurance.",
    thenConsider: "Policies; Pricing; How it works",
  },
  {
    priority: "Controlling who can book and how",
    startWith: "Travel rules & delegated booking",
    why: "Maps to policy/authorization and users/delegates.",
    thenConsider: "Employee travel; Resources",
  },
  {
    priority: "Organizing spend and business billing",
    startWith: "Cost allocation & business billing",
    why: "Maps to billing entities, allocation, statements and reporting.",
    thenConsider: "Pricing; Resources",
  },
  {
    priority: "Authorized admin visibility or recovery",
    startWith: "Journey visibility & support",
    why: "Maps to Business trips/live journeys and specialist support/safety.",
    thenConsider: "Support; Safety",
  },
];

export default function NeedsCompare() {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-stone-100 py-14 font-['Space_Grotesk'] sm:py-16 lg:py-20"
    >
      <div className="mx-auto flex w-full max-w-[1760px] flex-col gap-8 px-5 sm:px-8 lg:gap-10 lg:px-12 xl:px-20 2xl:px-36">
        {/* Heading */}
        <div
          className={`flex flex-col items-start gap-3.5 transition-all duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold leading-5 tracking-tight text-gray-600">
            COMPARE YOUR NEEDS
          </p>

          <h2 className="text-3xl font-bold leading-10 text-black sm:text-4xl">
            If your priority is...
          </h2>
        </div>

        {/* Comparison Table */}
        <div
          className={`w-full overflow-hidden rounded-[20px] border border-yellow-200 bg-white transition-all delay-100 duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          {/* Desktop Header */}
          <div className="hidden grid-cols-[1.15fr_1.15fr_1.35fr_1.15fr] gap-6 border-b border-yellow-200 bg-blue-900 px-6 py-4 md:grid">
            <div className="text-xs font-bold leading-5 tracking-tight text-blue-100">
              IF YOUR PRIORITY IS...
            </div>

            <div className="text-xs font-bold leading-5 tracking-tight text-blue-100">
              START WITH...
            </div>

            <div className="text-xs font-bold leading-5 tracking-tight text-blue-100">
              WHY
            </div>

            <div className="text-xs font-bold leading-5 tracking-tight text-blue-100">
              THEN CONSIDER
            </div>
          </div>

          {/* Rows */}
          {rows.map((row, index) => (
            <div
              key={row.priority}
              style={{
                transitionDelay: `${150 + index * 70}ms`,
              }}
              className={`border-b border-yellow-200 last:border-b-0 transition-all duration-500 ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0"
              }`}
            >
              {/* Desktop */}
              <div className="hidden grid-cols-[1.15fr_1.15fr_1.35fr_1.15fr] gap-6 px-6 py-4 md:grid md:min-h-[72px] md:items-center">
                <p className="text-xs leading-5 text-gray-700">
                  {row.priority}
                </p>

                <p className="text-sm font-bold leading-5 text-blue-600">
                  {row.startWith}
                </p>

                <p className="text-xs leading-5 text-gray-700">
                  {row.why}
                </p>

                <p className="text-xs leading-5 text-gray-700">
                  {row.thenConsider}
                </p>
              </div>

              {/* Mobile */}
              <div className="flex flex-col gap-3 px-5 py-5 md:hidden">
                <div>
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-wide text-gray-500">
                    If your priority is
                  </p>
                  <p className="text-xs leading-5 text-gray-700">
                    {row.priority}
                  </p>
                </div>

                <div>
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-wide text-gray-500">
                    Start with
                  </p>
                  <p className="text-sm font-bold leading-5 text-blue-600">
                    {row.startWith}
                  </p>
                </div>

                <div>
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-wide text-gray-500">
                    Why
                  </p>
                  <p className="text-xs leading-5 text-gray-700">
                    {row.why}
                  </p>
                </div>

                <div>
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-wide text-gray-500">
                    Then consider
                  </p>
                  <p className="text-xs leading-5 text-gray-700">
                    {row.thenConsider}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="flex items-start gap-2">
          <div className="mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center">
            <svg
              viewBox="0 0 16 16"
              fill="none"
              className="h-3.5 w-3.5 text-gray-600"
              aria-hidden="true"
            >
              <circle
                cx="8"
                cy="8"
                r="6"
                stroke="currentColor"
                strokeWidth="1.28"
              />
              <path
                d="M8 7v4"
                stroke="currentColor"
                strokeWidth="1.28"
                strokeLinecap="round"
              />
              <circle
                cx="8"
                cy="4.7"
                r=".7"
                fill="currentColor"
              />
            </svg>
          </div>

          <p className="text-xs leading-5 text-gray-600">
            &quot;Start with&quot; means the most relevant content path — not
            that your organization is eligible, a capability is enabled, or a
            plan has been selected.
          </p>
        </div>

        {/* CTA Cards */}
        <div className="grid grid-cols-1 gap-5 pt-2 sm:gap-6 lg:grid-cols-2">
          {/* New Account */}
          <div
            className={`group flex flex-col rounded-[20px] border border-blue-600 bg-white p-6 transition-all duration-700 hover:-translate-y-1 hover:shadow-xl sm:p-7 ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <h3 className="text-2xl font-bold leading-7 text-black">
              New to Zoiko for Business?
            </h3>

            <p className="mt-1.5 pb-2 text-sm leading-5 text-gray-700">
              Create a business account to start setting up your organization.
            </p>

            <Link
              href="/create-business-account"
              className="mt-3 w-full rounded-full bg-blue-600 px-6 py-3.5 text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md text-center inline-block"
            >
              Create Business Account
            </Link>
          </div>

          {/* Existing Account */}
          <div
            className={`group flex flex-col rounded-[20px] border border-yellow-200 bg-white p-6 transition-all delay-100 duration-700 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl sm:p-7 ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <h3 className="text-2xl font-bold leading-7 text-black">
              Already have business access?
            </h3>

            <p className="mt-1.5 pb-2 text-sm leading-5 text-gray-700">
              Sign in to your existing Zoiko for Business account.
            </p>

            <Link
              href="/business/sign-in"
              className="mt-3 w-full rounded-full border border-blue-900 px-6 py-3.5 text-base font-semibold text-blue-900 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-50 text-center inline-block"
            >
              Business sign in
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}