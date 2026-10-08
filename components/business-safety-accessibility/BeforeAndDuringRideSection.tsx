"use client";

import Link from "next/link";

export default function BeforeAndDuringRideSection() {
  return (
    <section className="w-full bg-[#0B1328] px-4 py-16 sm:px-6 sm:py-20 lg:px-12 xl:px-24">
      <div className="mx-auto max-w-[1240px]">
        
        {/* Section Heading */}
        <div className="max-w-[640px]">
          <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Before and during the ride
          </h2>
        </div>

        {/* 2 Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          
          {/* Card 1: Before the ride */}
          <div className="flex flex-col rounded-3xl border border-[#1E3A5F]/60 bg-[#112240] p-7 sm:p-9 shadow-lg">
            <span className="font-['Inter'] text-xs font-semibold uppercase tracking-wider text-blue-400">
              Before the ride
            </span>

            <div className="mt-5 flex flex-col divide-y divide-[#1E3A5F]/60">
              <div className="py-4 first:pt-0">
                <h3 className="font-['Inter'] text-base font-bold text-white">
                  Check ride details in the app
                </h3>
                <p className="mt-1 font-['Inter'] text-sm leading-6 text-blue-100/70">
                  Use your booking and trip view, never details copied from elsewhere.
                </p>
              </div>

              <div className="py-4">
                <h3 className="font-['Inter'] text-base font-bold text-white">
                  Know the safety tools
                </h3>
                <p className="mt-1 font-['Inter'] text-sm leading-6 text-blue-100/70">
                  Find the in-ride safety features before you travel.
                </p>
              </div>

              <div className="py-4">
                <h3 className="font-['Inter'] text-base font-bold text-white">
                  Plan the pickup
                </h3>
                <p className="mt-1 font-['Inter'] text-sm leading-6 text-blue-100/70">
                  Add clear pickup and access notes where you can.
                </p>
              </div>

              <div className="py-4 last:pb-0">
                <h3 className="font-['Inter'] text-base font-bold text-white">
                  Confirm assistance
                </h3>
                <p className="mt-1 font-['Inter'] text-sm leading-6 text-blue-100/70">
                  Check requested needs in the trip view, where shown.
                </p>
              </div>
            </div>
          </div>

          {/* Card 2: During the ride */}
          <div className="flex flex-col rounded-3xl border border-[#1E3A5F]/60 bg-[#112240] p-7 sm:p-9 shadow-lg">
            <span className="font-['Inter'] text-xs font-semibold uppercase tracking-wider text-blue-400">
              During the ride
            </span>

            <div className="mt-5 flex flex-col divide-y divide-[#1E3A5F]/60">
              {/* Immediate Danger */}
              <div className="flex flex-col justify-between gap-2 py-4 first:pt-0 sm:flex-row sm:items-center">
                <span className="font-['Inter'] text-base font-bold text-red-400">
                  Immediate danger
                </span>
                <Link
                  href="/rider-safety"
                  className="inline-flex w-fit items-center rounded-full bg-[#C4362B] px-3.5 py-1.5 font-['Inter'] text-xs font-semibold text-white shadow-sm transition-all hover:bg-red-700 hover:scale-105 active:scale-95"
                >
                  Safety / SOS
                </Link>
              </div>

              {/* Assistance need not met */}
              <div className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center">
                <span className="font-['Inter'] text-base font-bold text-white">
                  Assistance need not met, no danger
                </span>
                <Link
                  href="/report-an-issue"
                  className="inline-flex w-fit items-center rounded-full border border-blue-700/50 bg-[#162C4E] px-3.5 py-1.5 font-['Inter'] text-xs font-semibold text-blue-200 transition-all hover:bg-blue-900/60 hover:text-white"
                >
                  Accessibility support
                </Link>
              </div>

              {/* Route or pickup confusion */}
              <div className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center">
                <span className="font-['Inter'] text-base font-bold text-white">
                  Route or pickup confusion
                </span>
                <Link
                  href="/rider-safety"
                  className="inline-flex w-fit items-center rounded-full border border-blue-700/50 bg-[#162C4E] px-3.5 py-1.5 font-['Inter'] text-xs font-semibold text-blue-200 transition-all hover:bg-blue-900/60 hover:text-white"
                >
                  Live trip support
                </Link>
              </div>

              {/* Driver or vehicle doesn't match */}
              <div className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center">
                <span className="font-['Inter'] text-base font-bold text-white">
                  Driver or vehicle doesn’t match
                </span>
                <Link
                  href="/book-manage-travel"
                  className="inline-flex w-fit items-center rounded-full border border-blue-700/50 bg-[#162C4E] px-3.5 py-1.5 font-['Inter'] text-xs font-semibold text-blue-200 transition-all hover:bg-blue-900/60 hover:text-white"
                >
                  Live trip view
                </Link>
              </div>

              {/* General service concern */}
              <div className="flex flex-col justify-between gap-2 py-4 last:pb-0 sm:flex-row sm:items-center">
                <span className="font-['Inter'] text-base font-bold text-white">
                  General service concern
                </span>
                <Link
                  href="/business-support"
                  className="inline-flex w-fit items-center rounded-full border border-blue-700/50 bg-[#162C4E] px-3.5 py-1.5 font-['Inter'] text-xs font-semibold text-blue-200 transition-all hover:bg-blue-900/60 hover:text-white"
                >
                  Non-emergency support
                </Link>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
