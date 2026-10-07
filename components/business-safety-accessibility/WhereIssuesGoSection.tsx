"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const issueRoutes = [
  {
    issue: "Assistance request wasn’t met",
    destination: "Accessibility issue report",
    isRed: false,
    href: "/business-support",
  },
  {
    issue: "Vehicle didn’t match the need",
    destination: "Accessibility issue report",
    isRed: false,
    href: "/business-support",
  },
  {
    issue: "Refused or canceled because of accessibility",
    destination: "Support escalation",
    isRed: false,
    href: "/business-support",
  },
  {
    issue: "General service quality",
    destination: "Non-emergency support",
    isRed: false,
    href: "/business-support",
  },
  {
    issue: "Safety incident",
    destination: "Safety incident report",
    isRed: true,
    href: "/rider-safety",
  },
  {
    issue: "Claim or insurance question",
    destination: "Claims route",
    isRed: false,
    href: "/business-support",
  },
];

export default function WhereIssuesGoSection() {
  return (
    <section className="w-full bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-12 xl:px-24">
      <div className="mx-auto max-w-[1240px]">
        
        {/* Section Heading */}
        <div className="max-w-[700px]">
          <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
            Where each kind of issue goes
          </h2>
          <p className="mt-4 font-['Inter'] text-base leading-7 text-[#475569]">
            Choosing the right route gets your report to the people who can act on it.
          </p>
        </div>

        {/* Issue Routing Table */}
        <div className="mt-10 flex flex-col divide-y divide-gray-100 rounded-2xl border border-gray-200/80 bg-white shadow-sm">
          {issueRoutes.map((item) => (
            <div
              key={item.issue}
              className="flex flex-col items-start justify-between gap-3 px-6 py-4.5 transition-colors hover:bg-gray-50/70 sm:flex-row sm:items-center sm:gap-6 sm:py-5"
            >
              {/* Issue Description */}
              <span
                className={`font-['Inter'] text-base font-semibold ${
                  item.isRed ? "text-[#C4362B]" : "text-[#0B1528]"
                }`}
              >
                {item.issue}
              </span>

              {/* Arrow and Destination Route */}
              <div className="flex items-center gap-3 self-end sm:self-auto">
                <span className="hidden text-gray-400 sm:inline" aria-hidden="true">
                  →
                </span>
                <Link
                  href={item.href}
                  className={`inline-flex items-center rounded-full px-4 py-1.5 font-['Inter'] text-xs font-semibold sm:text-sm transition-all ${
                    item.isRed
                      ? "bg-[#C4362B] text-white hover:bg-red-700 shadow-sm"
                      : "bg-gray-100 text-blue-600 hover:bg-gray-200"
                  }`}
                >
                  {item.destination}
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/business-support"
            className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#2457FF] px-7 py-3 text-base font-semibold text-white shadow-sm transition-all hover:bg-blue-700 hover:shadow-md"
          >
            Report an issue
          </Link>
          <Link
            href="/rider-safety"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-7 py-3 text-base font-semibold text-[#0B1528] transition-all hover:border-gray-400 hover:bg-gray-50"
          >
            <span>Report a safety incident</span>
            <ArrowRight className="h-4 w-4 text-gray-500" />
          </Link>
        </div>

      </div>
    </section>
  );
}
