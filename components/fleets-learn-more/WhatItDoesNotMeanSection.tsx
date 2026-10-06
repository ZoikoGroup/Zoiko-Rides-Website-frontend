import React from "react";

interface Item {
  text: React.ReactNode;
}

const ITEMS: Item[] = [
  { text: "It isn’t an application" },
  { text: "It isn’t an approval or acceptance" },
  {
    text: (
      <>
        It isn’t a contract or commercial
        <br className="hidden xl:inline" /> offer
      </>
    ),
  },
  { text: "It doesn’t authorize you in a market" },
  { text: "It doesn’t grant API access" },
  {
    text: (
      <>
        It doesn’t promise bookings or
        <br className="hidden xl:inline" /> timelines
      </>
    ),
  },
];

export const WhatItDoesNotMeanSection = () => {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-12 py-16 md:py-24 bg-[rgba(18,19,28,1)] text-white flex justify-center">
      <div className="w-full max-w-[1280px] flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">
        {/* Left Header - Vertically Centered */}
        <div className="w-full lg:w-[420px] flex flex-col shrink-0">
          <h2 className="text-white text-3xl sm:text-4xl lg:text-[40px] font-bold font-['Space_Grotesk'] leading-[1.15] tracking-tight">
            What learning more
            <br />
            doesn’t mean
          </h2>
          <p className="mt-4 text-[rgba(185,187,198,1)] text-sm sm:text-base font-normal font-['Inter'] leading-relaxed max-w-[420px]">
            This page helps you decide your next step.
            <br className="hidden sm:inline" />
            Nothing here commits you, or us, to anything.
          </p>
        </div>

        {/* Right 6 Dark Bordered Boxes */}
        <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ITEMS.map((item, idx) => (
            <div
              key={idx}
              className="px-6 py-5 rounded-[18px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.12)] flex items-center gap-4 transition-colors hover:border-white/20"
            >
              <div className="w-5 h-5 shrink-0 flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/fleets-learn-more/SVG (3).svg"
                  alt="cross"
                  className="w-5 h-5 object-contain"
                />
              </div>
              <span className="text-white text-sm sm:text-[15px] font-normal font-['Inter'] leading-relaxed">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
