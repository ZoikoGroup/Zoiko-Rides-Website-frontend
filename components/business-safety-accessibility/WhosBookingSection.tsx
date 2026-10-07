"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

const bookingCategories = [
  {
    title: "Employees",
    description: "Use your organization’s booking and accessibility controls.",
    linkText: "Book & manage travel",
    href: "/book-manage-travel",
  },
  {
    title: "Delegates",
    description:
      "Add travel-related needs for someone only within the access you’ve been given.",
    linkText: "People & delegates",
    href: "/business-people-delegates",
  },
  {
    title: "Guests",
    description:
      "Guests can have their needs added without joining your roster.",
    linkText: "Guest travel",
    href: "/business-guest-travel",
  },
  {
    title: "Scheduled rides",
    description:
      "Needs carry into each ride in a series, where scheduled travel supports it.",
    linkText: "Scheduled travel",
    href: "/business-scheduled-travel",
  },
];

export default function WhosBookingSection() {
  return (
    <section className="w-full bg-[#F8FAFC] px-4 py-16 sm:px-6 sm:py-20 lg:px-12 xl:px-24">
      <div className="mx-auto max-w-[1240px]">
        
        {/* Section Heading */}
        <div className="max-w-[640px]">
          <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
            Who’s booking, and for whom
          </h2>
        </div>

        {/* 4 Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {bookingCategories.map((cat) => (
            <div
              key={cat.title}
              className="flex min-h-[220px] flex-col justify-between rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
            >
              <div>
                <h3 className="font-['Space_Grotesk'] text-lg font-semibold text-[#0B1528]">
                  {cat.title}
                </h3>
                <p className="mt-2.5 font-['Inter'] text-sm leading-6 text-[#475569]">
                  {cat.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-100">
                <Link
                  href={cat.href}
                  className="group inline-flex items-center gap-1.5 font-['Inter'] text-sm font-semibold text-[#2457FF] transition-colors hover:text-blue-700"
                >
                  <span className="underline decoration-blue-300 underline-offset-4 group-hover:decoration-blue-700">
                    {cat.linkText}
                  </span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Policy Safeguard Callout Banner */}
        <div className="mt-8 flex items-start gap-3.5 rounded-2xl border border-teal-200 bg-[#E6F4F1] p-5 text-teal-950 sm:items-center sm:px-6 sm:py-4">
          <ShieldCheck className="h-6 w-6 shrink-0 text-teal-700" />
          <p className="font-['Inter'] text-sm leading-6 text-teal-900 sm:text-base">
            <span className="font-bold">
              Travel policy doesn’t silently override accessibility needs.
            </span>{" "}
            Required capabilities stay part of the booking.
          </p>
        </div>

      </div>
    </section>
  );
}
