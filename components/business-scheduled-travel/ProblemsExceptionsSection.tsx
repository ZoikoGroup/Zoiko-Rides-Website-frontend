"use client";

import Link from "next/link";
import { AlertTriangle } from "lucide-react";

const exceptionCards = [
  {
    title: "Capacity still pending",
    description:
      "The ride isn’t fully confirmed yet. Check its current status after signing in.",
    linkText: "Check your schedule",
    href: "/create-business-account",
    isRed: false,
  },
  {
    title: "Driver or vehicle reassigned",
    description:
      "A different driver or vehicle may take over. Your schedule shows the current details.",
    linkText: "View your ride",
    href: "/create-business-account",
    isRed: false,
  },
  {
    title: "A ride is at risk",
    description:
      "Go to your business trip details or contact support for the latest information.",
    linkText: "Get support",
    href: "/business-support",
    isRed: false,
  },
  {
    title: "Ride canceled or not completed",
    description:
      "See your rebooking options. The original booking record is kept.",
    linkText: "Rebooking guidance",
    href: "/policies-approvals",
    isRed: false,
  },
  {
    title: "A passenger is affected",
    description: "Use your organization’s approved support route.",
    linkText: "Get support",
    href: "/business-support",
    isRed: false,
  },
  {
    title: "Safety issue",
    description:
      "If anyone is in danger, use the in-ride safety tools or call local emergency services now.",
    linkText: "Get safety help",
    href: "/rider-safety",
    isRed: true,
  },
];

export default function ProblemsExceptionsSection() {
  return (
    <section className="w-full bg-[#eae8e3] px-4 pt-6 pb-20 sm:px-6 sm:pb-24 lg:px-12 xl:px-20">
      <div className="mx-auto max-w-[1240px]">
        
        {/* Section Heading */}
        <div className="mb-8 max-w-[640px]">
          <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
            Problems and exceptions
          </h2>
        </div>

        {/* 6 Cards Grid (3 columns on desktop) */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 sm:gap-6">
          {exceptionCards.map((card) => (
            <div
              key={card.title}
              className={`flex flex-col justify-between rounded-2xl p-6 sm:p-7 shadow-[0_2px_8px_rgba(0,0,0,0.03)] transition-all ${
                card.isRed
                  ? "border-l-4 border-[#C81E1E] bg-[#FFF5F5]"
                  : "border-l-4 border-[#2457FF] bg-white"
              }`}
            >
              <div>
                <div className="flex items-center gap-2">
                  {card.isRed && (
                    <AlertTriangle className="h-4 w-4 shrink-0 text-[#C81E1E]" />
                  )}
                  <h3
                    className={`font-['Space_Grotesk'] text-base font-bold sm:text-lg ${
                      card.isRed ? "text-[#C81E1E]" : "text-[#0B1528]"
                    }`}
                  >
                    {card.title}
                  </h3>
                </div>
                <p className="mt-2.5 font-['Inter'] text-xs leading-relaxed text-[#475569] sm:text-sm">
                  {card.description}
                </p>
              </div>

              <div className="mt-6">
                <Link
                  href={card.href}
                  className={`font-['Inter'] text-xs font-semibold underline underline-offset-4 sm:text-sm ${
                    card.isRed
                      ? "text-[#C81E1E] hover:text-red-800"
                      : "text-[#2457FF] hover:text-blue-800"
                  }`}
                >
                  {card.linkText}
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
