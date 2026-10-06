import React from "react";
import Link from "next/link";

export const NotifyMeHeroSection = () => {
  return (
    <React.Fragment>
      {/* SECTION 1: HERO */}
      <section className="w-full px-4 md:px-10 lg:px-24 pt-16 md:pt-20 bg-white flex flex-col items-center">
        <div className="w-full max-w-4xl flex flex-col items-center text-center">
          <h1 className="text-[#12131C] text-4xl md:text-5xl font-bold font-['Space_Grotesk'] tracking-tight">
            Notify Me
          </h1>
          <p className="mt-4 max-w-[560px] text-[#4F5262] text-base font-normal font-['Inter'] leading-7">
            Choose the market and partnership update you want to hear about. We&apos;ll
            <br className="hidden sm:inline" /> notify you if that option becomes available.
          </p>

          <div className="mt-6 flex justify-center items-center gap-3 flex-wrap">
            <button className="px-7 py-3 bg-[#2457FF] hover:bg-[#1E45D9] text-white rounded-full font-semibold font-['Inter'] text-sm md:text-base transition-colors cursor-pointer">
              Notify me
            </button>
            <Link
              href="/fleets-and-transport-partners"
              className="px-7 py-3 bg-white border border-[#D1D5DB] hover:border-gray-400 text-gray-900 rounded-full font-semibold font-['Inter'] text-sm md:text-base transition-colors"
            >
              Back to Fleets &amp; Transport Partners
            </Link>
          </div>

          <div className="mt-6 w-full max-w-[620px] px-6 py-4 rounded-2xl border border-dashed border-[#D1D5DB] bg-white flex flex-col justify-center items-center">
            <p className="text-center text-[#4F5262] text-xs md:text-sm font-normal font-['Inter'] leading-6">
              This is not an application, waitlist position, approval, or guarantee that a market or
              <br className="hidden sm:inline" /> partnership program will open.
            </p>
          </div>
        </div>

        {/* 3 Hero Images */}
        <div className="w-full max-w-[1200px] mt-10 flex items-end justify-center gap-4 md:gap-6 px-4">
          <div className="w-[331px] h-[240px] rounded-t-[32px] overflow-hidden shrink-0 hidden sm:block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="w-full h-full object-cover"
              src="/fleets-notify-me/image (3).png"
              alt="Fleet driver"
            />
          </div>
          <div className="w-full sm:w-[464px] h-[260px] sm:h-[300px] rounded-t-[32px] overflow-hidden shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="w-full h-full object-cover"
              src="/fleets-notify-me/image (2).png"
              alt="Fleet luxury ride"
            />
          </div>
          <div className="w-[331px] h-[240px] rounded-t-[32px] overflow-hidden shrink-0 hidden sm:block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="w-full h-full object-cover"
              src="/fleets-notify-me/image (1).png"
              alt="Fleet passengers"
            />
          </div>
        </div>
      </section>
    </React.Fragment>
  );
};