"use client";

import Link from "next/link";
import { Info, CalendarDays, ArrowRight } from "lucide-react";

interface ScheduledTravelHeroProps {
  onFindClick?: () => void;
}

export default function ScheduledTravelHero({
  onFindClick,
}: ScheduledTravelHeroProps) {
  return (
    <section className="relative w-full bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-12 xl:px-24">
      <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-12 lg:flex-row lg:gap-16">
        
        {/* Left Content Column */}
        <div className="flex flex-1 flex-col items-start text-left">
          {/* Eyebrow badge */}
          

          {/* Heading */}
          <h1 className="font-['Space_Grotesk'] text-4xl font-semibold leading-[1.12] tracking-tight text-[#0B1528] sm:text-5xl lg:text-[52px]">
            Scheduled travel
          </h1>

          {/* Subtitle */}
          <p className="mt-5 max-w-[500px] font-['Inter'] text-base font-normal leading-7 text-[#475569] sm:text-lg">
            Set up recurring or scheduled rides for regular routes and commutes.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              onClick={onFindClick}
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#2457FF] px-7 py-3 text-base font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Find what you need
            </button>
            <Link
              href="/book-manage-travel"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#D1D5DB] bg-white px-7 py-3 text-base font-semibold text-[#0B1528] transition-all duration-200 hover:border-gray-400 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300"
            >
              <span>Open scheduled transport</span>
              <ArrowRight className="h-4 w-4 text-gray-500" />
            </Link>
          </div>

          {/* Notice Callout */}
          <div className="mt-8 flex max-w-[520px] items-start gap-3.5 border-t border-gray-100 pt-6">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gray-100 text-blue-600">
              <Info className="h-5 w-5" />
            </div>
            <p className="font-['Inter'] text-xs leading-5 text-[#64748B] sm:text-sm">
              Guidance explains scheduled and recurring travel. Capacity, assignment and live trip status are shown only in the appropriate signed-in Zoiko Rides workflow.
            </p>
          </div>
        </div>

        {/* Right Weekly Commute Illustration Card */}
        <div className="w-full flex-1 max-w-[580px]">
          <div className="rounded-3xl border border-gray-200/80 bg-[#F4F6F8] p-6 sm:p-7 shadow-sm">
            {/* Header */}
            <div className="flex items-center justify-between pb-4">
              <h3 className="font-['Space_Grotesk'] text-base font-semibold text-[#0B1528] sm:text-lg">
                Example: a weekly commute
              </h3>
              <span className="rounded-full bg-white px-3 py-1 font-['Inter'] text-xs font-semibold text-[#64748B] shadow-sm">
                Illustration
              </span>
            </div>

            {/* 5 Day Columns Grid */}
            <div className="grid grid-cols-5 gap-2 pt-2">
              {/* Monday */}
              <div className="flex min-h-[220px] flex-col rounded-2xl bg-white p-2 sm:p-2.5 shadow-sm">
                <span className="text-center font-['Inter'] text-xs font-semibold text-[#64748B]">
                  Mon
                </span>
                <div className="mt-2 flex flex-col gap-2">
                  <div className="rounded-lg bg-[#2457FF] p-2 text-white">
                    <span className="block font-['Inter'] text-[11px] font-bold">
                      08:15
                    </span>
                    <span className="mt-0.5 block font-['Inter'] text-[10px] font-medium leading-tight text-white/90">
                      Home → Office
                    </span>
                  </div>
                  <div className="rounded-lg bg-[#F1F5F9] p-2 text-[#1E293B]">
                    <span className="block font-['Inter'] text-[11px] font-bold">
                      17:45
                    </span>
                    <span className="mt-0.5 block font-['Inter'] text-[10px] font-medium leading-tight text-[#475569]">
                      Office → Home
                    </span>
                  </div>
                </div>
              </div>

              {/* Tuesday */}
              <div className="flex min-h-[220px] flex-col rounded-2xl bg-white p-2 sm:p-2.5 shadow-sm">
                <span className="text-center font-['Inter'] text-xs font-semibold text-[#64748B]">
                  Tue
                </span>
                <div className="mt-2 flex flex-col gap-2">
                  <div className="rounded-lg bg-[#2457FF] p-2 text-white">
                    <span className="block font-['Inter'] text-[11px] font-bold">
                      08:15
                    </span>
                    <span className="mt-0.5 block font-['Inter'] text-[10px] font-medium leading-tight text-white/90">
                      Home → Office
                    </span>
                  </div>
                  <div className="rounded-lg bg-[#F1F5F9] p-2 text-[#1E293B]">
                    <span className="block font-['Inter'] text-[11px] font-bold">
                      17:45
                    </span>
                    <span className="mt-0.5 block font-['Inter'] text-[10px] font-medium leading-tight text-[#475569]">
                      Office → Home
                    </span>
                  </div>
                </div>
              </div>

              {/* Wednesday */}
              <div className="flex min-h-[220px] flex-col rounded-2xl bg-white p-2 sm:p-2.5 shadow-sm">
                <span className="text-center font-['Inter'] text-xs font-semibold text-[#64748B]">
                  Wed
                </span>
                <div className="mt-2 flex flex-col gap-2">
                  <div className="rounded-lg bg-[#2457FF] p-2 text-white">
                    <span className="block font-['Inter'] text-[11px] font-bold">
                      08:15
                    </span>
                    <span className="mt-0.5 block font-['Inter'] text-[10px] font-medium leading-tight text-white/90">
                      Home → Office
                    </span>
                  </div>
                  <div className="rounded-lg bg-[#F1F5F9] p-2 text-[#1E293B]">
                    <span className="block font-['Inter'] text-[11px] font-bold">
                      17:45
                    </span>
                    <span className="mt-0.5 block font-['Inter'] text-[10px] font-medium leading-tight text-[#475569]">
                      Office → Home
                    </span>
                  </div>
                </div>
              </div>

              {/* Thursday */}
              <div className="flex min-h-[220px] flex-col rounded-2xl bg-white p-2 sm:p-2.5 shadow-sm">
                <span className="text-center font-['Inter'] text-xs font-semibold text-[#64748B]">
                  Thu
                </span>
                <div className="mt-2 flex flex-col gap-2">
                  <div className="rounded-lg bg-[#EA580C] p-2 text-white">
                    <span className="block font-['Inter'] text-[11px] font-bold">
                      06:30
                    </span>
                    <span className="mt-0.5 block font-['Inter'] text-[10px] font-medium leading-tight text-white/90">
                      Home → Airport
                    </span>
                  </div>
                </div>
              </div>

              {/* Friday */}
              <div className="flex min-h-[220px] flex-col rounded-2xl bg-white p-2 sm:p-2.5 shadow-sm">
                <span className="text-center font-['Inter'] text-xs font-semibold text-[#64748B]">
                  Fri
                </span>
                <div className="mt-2 flex flex-col gap-2">
                  <div className="rounded-lg bg-[#2457FF] p-2 text-white">
                    <span className="block font-['Inter'] text-[11px] font-bold">
                      08:15
                    </span>
                    <span className="mt-0.5 block font-['Inter'] text-[10px] font-medium leading-tight text-white/90">
                      Home → Office
                    </span>
                  </div>
                  <div className="rounded-lg bg-[#F1F5F9] p-2 text-[#1E293B]">
                    <span className="block font-['Inter'] text-[11px] font-bold">
                      17:45
                    </span>
                    <span className="mt-0.5 block font-['Inter'] text-[10px] font-medium leading-tight text-[#475569]">
                      Office → Home
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="mt-5 flex items-center gap-6 pt-3 border-t border-gray-200">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-sm bg-[#2457FF]" />
                <span className="font-['Inter'] text-xs font-normal text-[#475569]">
                  Recurring series
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-sm bg-[#EA580C]" />
                <span className="font-['Inter'] text-xs font-normal text-[#475569]">
                  One scheduled ride
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
