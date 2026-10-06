import React from "react";
import Link from "next/link";

export const LearnMoreHeroSection = () => {
  return (
    <section className="relative w-full bg-[#12131C] overflow-hidden">
      {/* Exact Figma Background Car Image */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/fleets-learn-more/Section - 01 HERO.png"
          alt="Hero section background"
          className="w-full h-full object-cover object-center"
        />
      </div>

      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12 py-16 md:py-24 lg:py-28 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
        {/* Left Column Content */}
        <div className="flex-1 w-full max-w-[620px] flex flex-col items-start">
          <h1 className="text-white text-4xl sm:text-5xl lg:text-[54px] font-bold font-['Space_Grotesk'] leading-[1.12] tracking-tight">
            Learn how partnering
            <br />
            with Zoiko Rides works
          </h1>

          <p className="mt-5 text-[#B7B9C8] text-base md:text-lg font-normal font-['Inter'] leading-relaxed w-full max-w-[620px]">
            Explore partnership models, readiness areas, integration options and
            <br className="hidden sm:inline" /> the next steps for fleets and transport operators.
          </p>

          {/* Action CTA Buttons */}
          <div className="mt-8 flex items-center gap-4 flex-wrap">
            <Link
              href="#market-next-steps"
              className="px-7 py-3.5 bg-[#2457FF] hover:bg-[#1E45D9] text-white rounded-full font-semibold font-['Inter'] text-sm md:text-base transition-all shadow-lg hover:shadow-blue-500/25 cursor-pointer"
            >
              Check your next step
            </Link>
            <Link
              href="/fleets-and-transport-partners"
              className="px-7 py-3.5 bg-white/5 hover:bg-white/10 text-white border border-white/20 hover:border-white/40 rounded-full font-semibold font-['Inter'] text-sm md:text-base transition-all backdrop-blur-xs cursor-pointer"
            >
              Contact Partnerships
            </Link>
          </div>

          {/* Info Notice Box */}
          <div className="mt-10 p-5 rounded-2xl border border-[rgba(46,49,66,1)] bg-transparent max-w-[560px] flex items-start gap-3.5">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0 mt-0.5"
            >
              <circle cx="10" cy="10" r="7.5" stroke="#8FA8FF" strokeWidth="1.5" />
              <path d="M10 9.16667V14.1667M10 6.25V6.66667" stroke="#8FA8FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <p className="text-[#B7B9C8] text-xs sm:text-sm font-normal font-['Inter'] leading-relaxed">
              Requirements and availability vary by market. This page explains
              <br className="hidden sm:inline" /> the process. Final eligibility, commercial terms and approvals are
              <br className="hidden sm:inline" /> decided during onboarding.
            </p>
          </div>
        </div>

        {/* Right Column Visual Composition */}
        <div className="w-full lg:w-[520px] flex justify-center lg:justify-end shrink-0">
          <div className="relative w-full max-w-[480px]">
            {/* Top / Main Image */}
            <div className="w-full h-[340px] sm:h-[400px] rounded-[32px] overflow-hidden shadow-2xl bg-[#1A1C29]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/fleets-learn-more/Fleet driver leaning against a black sedan (1).png"
                alt="Fleet driver leaning against vehicle"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Overlapping Bottom-Left Image */}
            <div className="absolute -bottom-6 -left-4 sm:-bottom-8 sm:-left-6 w-[180px] sm:w-[220px] h-[180px] sm:h-[220px] rounded-[28px] overflow-hidden border-[5px] sm:border-[6px] border-[#12131C] shadow-2xl bg-[#1A1C29]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/fleets-learn-more/Travelers with luggage meeting a car at the curb.png"
                alt="Traveler meeting car"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Floating Badge (Bottom-Right) */}
            <div className="absolute -bottom-4 right-2 sm:-right-4 bg-white rounded-2xl p-4 sm:p-4.5 shadow-[0_12px_36px_rgba(0,0,0,0.35)] flex items-center gap-3.5 border border-white/80">
              <div className="size-10 rounded-xl bg-[#EEF2FB] flex items-center justify-center shrink-0">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6.375 2.25H3.375C2.75368 2.25 2.25 2.75368 2.25 3.375V6.375C2.25 6.99632 2.75368 7.5 3.375 7.5H6.375C6.99632 7.5 7.5 6.99632 7.5 6.375V3.375C7.5 2.75368 6.99632 2.25 6.375 2.25Z" stroke="#2457FF" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M14.625 2.25H11.625C11.0037 2.25 10.5 2.75368 10.5 3.375V6.375C10.5 6.99632 11.0037 7.5 11.625 7.5H14.625C15.2463 7.5 15.75 6.99632 15.75 6.375V3.375C15.75 2.75368 15.2463 2.25 14.625 2.25Z" stroke="#2457FF" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M10.5 10.5H7.5C6.87868 10.5 6.375 11.0037 6.375 11.625V14.625C6.375 15.2463 6.87868 15.75 7.5 15.75H10.5C11.1213 15.75 11.625 15.2463 11.625 14.625V11.625C11.625 11.0037 11.1213 10.5 10.5 10.5Z" stroke="#2457FF" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <h4 className="text-[#12131C] text-sm sm:text-base font-bold font-['Inter'] leading-tight">
                  3 partnership models
                </h4>
                <p className="text-[#6A6D7C] text-xs font-normal font-['Inter'] mt-0.5">
                  One set of standards
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
