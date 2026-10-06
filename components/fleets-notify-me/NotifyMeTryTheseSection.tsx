import React from "react";
import Link from "next/link";

export const NotifyMeTryTheseSection = () => {
  return (
    <section className="w-full px-4 md:px-10 lg:px-24 py-20 bg-white flex justify-center">
      <div className="w-full max-w-7xl flex flex-col gap-10">
        <h2 className="text-[#12131C] text-3xl md:text-5xl font-bold font-['Space_Grotesk'] tracking-tight">
          Not just waiting? Try these
        </h2>

        <div className="flex flex-col divide-y divide-[#E5E7EB]">
          {/* Item 1: Learn how partnership works */}
          <Link
            href="/fleets-and-transport-partners"
            className="py-6 flex items-center justify-between gap-4 group cursor-pointer"
          >
            <div className="flex items-center gap-5">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-[#F4F6FC] shrink-0">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M11.0013 6.41671C11.0013 5.93048 10.8081 5.46416 10.4643 5.12034C10.1205 4.77653 9.6542 4.58337 9.16797 4.58337H3.66797V16.5H9.16797C9.6542 16.5 10.1205 16.6932 10.4643 17.037C10.8081 17.3808 11.0013 17.8471 11.0013 18.3334M11.0013 6.41671V18.3334M11.0013 6.41671C11.0013 5.93048 11.1945 5.46416 11.5383 5.12034C11.8821 4.77653 12.3484 4.58337 12.8346 4.58337H18.3346V16.5H12.8346C12.3484 16.5 11.8821 16.6932 11.5383 17.037C11.1945 17.3808 11.0013 17.8471 11.0013 18.3334" stroke="#2457FF" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-[#12131C] text-lg md:text-xl font-bold font-['Space_Grotesk']">
                  Learn how partnership works
                </h3>
                <p className="text-[#4F5262] text-sm md:text-base font-normal font-['Inter']">
                  Models, readiness areas and onboarding stages
                </p>
              </div>
            </div>
            <div className="shrink-0 group-hover:translate-x-1.5 transition-transform duration-200">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.16797 10H15.8346M10.8346 15L15.8346 10L10.8346 5" stroke="#12131C" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </Link>

          {/* Item 2: Contact Partnerships */}
          <Link
            href="/contact"
            className="py-6 flex items-center justify-between gap-4 group cursor-pointer"
          >
            <div className="flex items-center gap-5">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-[#F4F6FC] shrink-0">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19.2513 11.0001C19.2444 12.2486 18.9189 13.4746 18.3055 14.5621C17.6922 15.6496 16.8113 16.5625 15.7464 17.2143C14.6815 17.8661 13.4678 18.2352 12.2204 18.2867C10.9729 18.3381 9.73293 18.0702 8.61797 17.5084L3.66797 18.3334L4.58464 14.1167C4.17134 12.1718 4.54759 10.1424 5.63061 8.47484C6.71363 6.80733 8.41471 5.63835 10.3596 5.22505C12.3046 4.81176 14.334 5.18801 16.0015 6.27103C17.669 7.35405 18.838 9.05513 19.2513 11.0001Z" stroke="#2457FF" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-[#12131C] text-lg md:text-xl font-bold font-['Space_Grotesk']">
                  Contact Partnerships
                </h3>
                <p className="text-[#4F5262] text-sm md:text-base font-normal font-['Inter']">
                  For larger operators or strategic partnerships, where available
                </p>
              </div>
            </div>
            <div className="shrink-0 group-hover:translate-x-1.5 transition-transform duration-200">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.16797 10H15.8346M10.8346 15L15.8346 10L10.8346 5" stroke="#12131C" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </Link>

          {/* Item 3: See markets open for applications */}
          <Link
            href="/where-we-ride/airports"
            className="py-6 flex items-center justify-between gap-4 group cursor-pointer"
          >
            <div className="flex items-center gap-5">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-[#F4F6FC] shrink-0">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10.9987 19.25C10.9987 19.25 17.4154 13.5667 17.4154 8.25004C17.4154 6.54824 16.7393 4.91613 15.536 3.71277C14.3326 2.50941 12.7005 1.83337 10.9987 1.83337C9.29689 1.83337 7.66479 2.50941 6.46143 3.71277C5.25807 4.91613 4.58203 6.54824 4.58203 8.25004C4.58203 13.5667 10.9987 19.25 10.9987 19.25Z" stroke="#2457FF" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M10.9987 10.5417C12.2644 10.5417 13.2904 9.51569 13.2904 8.25004C13.2904 6.98439 12.2644 5.95837 10.9987 5.95837C9.73305 5.95837 8.70703 6.98439 8.70703 8.25004C8.70703 9.51569 9.73305 10.5417 10.9987 10.5417Z" stroke="#2457FF" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-[#12131C] text-lg md:text-xl font-bold font-['Space_Grotesk']">
                  See markets open for applications
                </h3>
                <p className="text-[#4F5262] text-sm md:text-base font-normal font-['Inter']">
                  Operate in more than one city? You may be able to apply elsewhere
                </p>
              </div>
            </div>
            <div className="shrink-0 group-hover:translate-x-1.5 transition-transform duration-200">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.16797 10H15.8346M10.8346 15L15.8346 10L10.8346 5" stroke="#12131C" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};
