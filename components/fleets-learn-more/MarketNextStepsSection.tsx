"use client";

import React, { useState } from "react";
import Link from "next/link";

interface MarketOption {
  city: string;
  country: string;
  status: "open" | "enquiries" | "upcoming";
  statusLabel: string;
  statusColor: string;
  description: React.ReactNode;
}

const MARKETS: MarketOption[] = [
  {
    city: "San Francisco Bay Area",
    country: "United States",
    status: "open",
    statusLabel: "Applications open",
    statusColor: "text-emerald-700 bg-emerald-50 border-emerald-200",
    description: (
      <>
        You can apply now. Review the readiness
        <br className="hidden sm:inline" /> areas first so you have what you need.
      </>
    ),
  },
  {
    city: "Seattle",
    country: "United States",
    status: "enquiries",
    statusLabel: "Taking enquiries",
    statusColor: "text-blue-700 bg-blue-50 border-blue-200",
    description: (
      <>
        Partnerships team is actively speaking with
        <br className="hidden sm:inline" /> regional fleets and airport operators.
      </>
    ),
  },
  {
    city: "London",
    country: "United Kingdom",
    status: "upcoming",
    statusLabel: "Opening soon",
    statusColor: "text-amber-700 bg-amber-50 border-amber-200",
    description: (
      <>
        Join the notification list to receive an update
        <br className="hidden sm:inline" /> as soon as applications launch.
      </>
    ),
  },
];

export const MarketNextStepsSection = () => {
  const [selectedMarketIndex, setSelectedMarketIndex] = useState<number>(0);
  const currentMarket = MARKETS[selectedMarketIndex];

  return (
    <section
      id="market-next-steps"
      className="w-full px-4 sm:px-6 lg:px-12 py-16 md:py-24 bg-[rgba(238,240,253,1)] flex justify-center border-t border-[#E5E7EB]"
    >
      <div className="w-full max-w-[1280px] flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <h2 className="text-[#12131C] text-3xl sm:text-4xl lg:text-[40px] font-bold font-['Space_Grotesk'] leading-[1.15] tracking-tight">
            Check what’s open in your market
          </h2>
          <p className="mt-3 text-[rgba(79,82,98,1)] text-sm sm:text-base font-normal font-['Inter'] leading-relaxed max-w-[580px]">
            Pick your market to see which next step is available there right now.
          </p>
        </div>

        {/* 2-Column Market Checker Layout */}
        <div className="flex flex-col lg:flex-row items-stretch justify-between gap-8">
          {/* Left Market Card */}
          <div className="w-full lg:w-[380px] xl:w-[410px] rounded-[24px] border border-[#E5E7EB] bg-white shadow-xs overflow-hidden flex flex-col shrink-0">
            <div className="h-52 sm:h-56 w-full bg-gray-100 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/fleets-learn-more/Travelers with luggage meeting a car at the curb (1).png"
                alt="Travelers with luggage meeting a car at the curb"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="p-6 sm:p-7 flex flex-col gap-5 flex-1 justify-between">
              <div className="flex flex-col gap-2">
                <label className="text-[#12131C] text-xs font-semibold font-['Inter']">
                  Operating market
                </label>
                <div className="relative">
                  <select
                    value={selectedMarketIndex}
                    onChange={(e) => setSelectedMarketIndex(Number(e.target.value))}
                    className="w-full h-12 px-4 pr-10 rounded-xl border border-[#D1D5DB] bg-white text-sm sm:text-base font-normal font-['Inter'] text-[#12131C] appearance-none focus:outline-none focus:border-blue-600 cursor-pointer shadow-2xs"
                  >
                    {MARKETS.map((m, idx) => (
                      <option key={idx} value={idx}>
                        {m.city}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                      <path
                        d="M1 1L5 5L9 1"
                        stroke="#12131C"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 flex flex-col gap-3">
                <div
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium font-['Inter'] w-fit ${currentMarket.statusColor}`}
                >
                  <span className="size-2 rounded-full bg-current" />
                  <span>{currentMarket.statusLabel}</span>
                </div>
                <p className="text-[rgba(79,82,98,1)] text-xs sm:text-sm font-normal font-['Inter'] leading-relaxed">
                  {currentMarket.description}
                </p>
              </div>
            </div>
          </div>

          {/* Right Action Options Cards */}
          <div className="flex-1 flex flex-col gap-4.5 justify-between">
            {/* Action Card 1: Start application */}
            <div className="p-6 sm:p-7 rounded-[20px] bg-white border-2 border-[#2457FF] shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 transition-all">
              <div className="flex items-start gap-4">
                <div className="size-12 rounded-2xl bg-[#EEF2FD] flex items-center justify-center shrink-0 mt-1 sm:mt-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/fleets-learn-more/extracted9/SVG-2.svg"
                    alt="Start application"
                    className="w-6 h-6 object-contain"
                  />
                </div>
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#2457FF] text-white text-[11px] font-semibold font-['Inter']">
                    Your next step
                  </span>
                  <h3 className="text-[#12131C] text-lg font-bold font-['Space_Grotesk'] mt-1.5">
                    Start application
                  </h3>
                  <p className="text-[rgba(79,82,98,1)] text-xs sm:text-sm font-normal font-['Inter'] mt-0.5 leading-relaxed">
                    For operators ready to apply where applications are
                    <br className="hidden xl:inline" /> open.
                  </p>
                </div>
              </div>
              <Link
                href="/fleets-notify-me"
                className="px-6 py-2.5 bg-[#2457FF] hover:bg-[#1E45D9] text-white rounded-full font-medium font-['Inter'] text-sm shrink-0 whitespace-nowrap transition-colors cursor-pointer"
              >
                Start application
              </Link>
            </div>

            {/* Action Card 2: Contact Partnerships */}
            <div className="p-6 sm:p-7 rounded-[20px] bg-white border border-[#E5E7EB] hover:border-gray-300 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 transition-all">
              <div className="flex items-start gap-4">
                <div className="size-12 rounded-2xl bg-[#EEF2FD] flex items-center justify-center shrink-0 mt-1 sm:mt-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/fleets-learn-more/extracted9/SVG-1.svg"
                    alt="Contact Partnerships"
                    className="w-6 h-6 object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-[#12131C] text-lg font-bold font-['Space_Grotesk']">
                    Contact Partnerships
                  </h3>
                  <p className="text-[rgba(79,82,98,1)] text-xs sm:text-sm font-normal font-['Inter'] mt-0.5 leading-relaxed">
                    For larger operators, strategic partners or questions
                    <br className="hidden xl:inline" /> about fit.
                  </p>
                </div>
              </div>
              <Link
                href="/fleets-and-transport-partners"
                className="px-5 py-2.5 bg-white border border-[#D1D5DB] hover:border-gray-400 text-[#12131C] rounded-full font-medium font-['Inter'] text-sm shrink-0 whitespace-nowrap transition-colors cursor-pointer"
              >
                Contact Partnerships
              </Link>
            </div>

            {/* Action Card 3: Notify me */}
            <div className="p-6 sm:p-7 rounded-[20px] bg-white border border-[#E5E7EB] hover:border-gray-300 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 transition-all">
              <div className="flex items-start gap-4">
                <div className="size-12 rounded-2xl bg-[#EEF2FD] flex items-center justify-center shrink-0 mt-1 sm:mt-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/fleets-learn-more/extracted9/SVG.svg"
                    alt="Notify me"
                    className="w-6 h-6 object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-[#12131C] text-lg font-bold font-['Space_Grotesk']">
                    Notify me
                  </h3>
                  <p className="text-[rgba(79,82,98,1)] text-xs sm:text-sm font-normal font-['Inter'] mt-0.5 leading-relaxed">
                    For markets that aren’t open yet. We’ll let you know if that
                    <br className="hidden xl:inline" /> changes.
                  </p>
                </div>
              </div>
              <Link
                href="/fleets-notify-me"
                className="px-6 py-2.5 bg-white border border-[#D1D5DB] hover:border-gray-400 text-[#12131C] rounded-full font-medium font-['Inter'] text-sm shrink-0 whitespace-nowrap transition-colors cursor-pointer"
              >
                Notify me
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
