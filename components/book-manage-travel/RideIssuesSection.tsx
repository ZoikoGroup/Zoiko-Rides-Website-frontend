"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ShieldAlert, FileText, ArrowRight, TriangleAlert } from "lucide-react";

export default function RideIssuesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`w-full bg-white px-5 py-16 transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-20 xl:px-0 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8">
        {/* Header */}
        <div className="flex flex-col items-start">
          <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
            If a ride doesn’t go to plan
          </h2>
        </div>

        {/* Safety Alert Banner */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#DC2626] p-5 shadow-sm sm:px-6 sm:py-5">
          <div className="flex items-center gap-3">
            <TriangleAlert className="h-6 w-6 shrink-0 text-white" />
            <p className="font-['Inter'] text-sm leading-6 text-white sm:text-base">
              <span className="font-bold">Safety concern during a ride?</span>{" "}
              <span>Use safety help straight away. Don’t wait for support.</span>
            </p>
          </div>

          <Link
            href="/rider-safety"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-white px-6 py-2.5 font-['Inter'] text-sm font-semibold text-[#DC2626] shadow-sm transition-all duration-200 hover:bg-gray-100 active:scale-95"
          >
            Get safety help now
          </Link>
        </div>

        {/* 4 Issue Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Card 1: Delayed */}
          <div className="flex flex-col justify-between rounded-[20px] border border-orange-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md">
            <div>
              <span className="inline-block rounded-full bg-amber-50 px-3 py-1 font-['Inter'] text-xs font-semibold text-amber-700">
                Delayed
              </span>

              <h3 className="mt-3 font-['Space_Grotesk'] text-lg font-semibold leading-7 text-[#0B1528]">
                The ride is running late
              </h3>

              <p className="mt-2 font-['Inter'] text-sm font-normal leading-5 text-[#334155]">
                Check the live trip for the current status, then contact support
                if needed.
              </p>
            </div>

            <Link
              href="/create-business-account"
              className="mt-6 font-['Inter'] text-sm font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]"
            >
              Open your trips
            </Link>
          </div>

          {/* Card 2: Canceled */}
          <div className="flex flex-col justify-between rounded-[20px] border border-orange-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md">
            <div>
              <span className="inline-block rounded-full bg-red-50 px-3 py-1 font-['Inter'] text-xs font-semibold text-red-600">
                Canceled
              </span>

              <h3 className="mt-3 font-['Space_Grotesk'] text-lg font-semibold leading-7 text-[#0B1528]">
                The ride was canceled
              </h3>

              <p className="mt-2 font-['Inter'] text-sm font-normal leading-5 text-[#334155]">
                See your rebooking options. Cancellation terms come from your
                current policy.
              </p>
            </div>

            <Link
              href="#browse-guides"
              className="mt-6 font-['Inter'] text-sm font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]"
            >
              Rebooking guidance
            </Link>
          </div>

          {/* Card 3: Not fulfilled */}
          <div className="flex flex-col justify-between rounded-[20px] border border-orange-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md">
            <div>
              <span className="inline-block rounded-full border border-gray-300 px-3 py-0.5 font-['Inter'] text-xs font-semibold text-gray-600">
                Not fulfilled
              </span>

              <h3 className="mt-3 font-['Space_Grotesk'] text-lg font-semibold leading-7 text-[#0B1528]">
                No ride arrived
              </h3>

              <p className="mt-2 font-['Inter'] text-sm font-normal leading-5 text-[#334155]">
                Follow the failed-ride guidance to get a remedy or a replacement
                ride.
              </p>
            </div>

            <Link
              href="/business-support"
              className="mt-6 font-['Inter'] text-sm font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]"
            >
              What to do next
            </Link>
          </div>

          {/* Card 4: Rebooking */}
          <div className="flex flex-col justify-between rounded-[20px] border border-orange-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md">
            <div>
              <span className="inline-block rounded-full bg-blue-50 px-3 py-1 font-['Inter'] text-xs font-semibold text-[#2563EB]">
                Rebooking
              </span>

              <h3 className="mt-3 font-['Space_Grotesk'] text-lg font-semibold leading-7 text-[#0B1528]">
                Booking a replacement
              </h3>

              <p className="mt-2 font-['Inter'] text-sm font-normal leading-5 text-[#334155]">
                A new booking is created. The original booking and its records
                are kept.
              </p>
            </div>

            <Link
              href="#browse-guides"
              className="mt-6 font-['Inter'] text-sm font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#1D4ED8]"
            >
              How rebooking works
            </Link>
          </div>
        </div>

        {/* Travel Policy Banner */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-5 rounded-3xl border border-gray-200 bg-[#F8FAFC] p-6 sm:p-8">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm text-[#2563EB]">
              <FileText className="h-6 w-6" strokeWidth={1.8} />
            </div>
            <div>
              <h3 className="font-['Space_Grotesk'] text-xl font-semibold text-[#0B1528]">
                Every booking follows your travel policy
              </h3>
              <p className="mt-1 font-['Inter'] text-sm text-[#334155] sm:text-base">
                Ride options, who can book for whom and whether approval is
                needed all come from your organization’s policy.
              </p>
            </div>
            <Link
              href="/policies-approvals"
              className="flex min-h-12 items-center justify-center rounded-full border border-gray-300 bg-white px-8 py-2 font-['Inter'] text-sm font-semibold text-[#0B1528] shadow-sm transition-all duration-200 hover:border-gray-400 hover:bg-gray-50"
            >
              Policies &amp; approvals
            </Link>
          </div>

          
        </div>
      </div>
    </section>
  );
}
