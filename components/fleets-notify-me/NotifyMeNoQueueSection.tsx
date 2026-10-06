import React from "react";

export const NotifyMeNoQueueSection = () => {
  return (
    <section className="w-full px-4 md:px-10 lg:px-24 py-20 bg-[#12131C] flex flex-col items-center text-center text-white">
      <div className="w-full max-w-7xl flex flex-col items-center">
        <h2 className="text-center text-white text-3xl md:text-4xl font-bold font-['Space_Grotesk'] leading-tight">
          Signing up doesn’t put you in a
          <br />
          queue
        </h2>
        <p className="mt-4 text-[#D4D2CC] text-sm md:text-base font-normal font-['Inter'] leading-7 max-w-[560px]">
          Everyone who signs up hears the same news at the same time. When a
          <br className="hidden sm:inline" /> market opens, applications are reviewed on their own merits.
        </p>

        {/* All 5 pill buttons in 1 single horizontal line */}
        <div className="mt-10 flex flex-nowrap items-center justify-center gap-3 w-full overflow-x-auto no-scrollbar py-1">
          <div className="px-5 py-3 rounded-full bg-white/[0.07] border border-white/[0.14] text-white text-sm md:text-base font-medium font-['Inter'] flex items-center gap-2.5 whitespace-nowrap shrink-0">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5" stroke="#FF8A57" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span>No waitlist position</span>
          </div>

          <div className="px-5 py-3 rounded-full bg-white/[0.07] border border-white/[0.14] text-white text-sm md:text-base font-medium font-['Inter'] flex items-center gap-2.5 whitespace-nowrap shrink-0">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5" stroke="#FF8A57" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span>No priority access</span>
          </div>

          <div className="px-5 py-3 rounded-full bg-white/[0.07] border border-white/[0.14] text-white text-sm md:text-base font-medium font-['Inter'] flex items-center gap-2.5 whitespace-nowrap shrink-0">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5" stroke="#FF8A57" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span>No launch dates</span>
          </div>

          <div className="px-5 py-3 rounded-full bg-white/[0.07] border border-white/[0.14] text-white text-sm md:text-base font-medium font-['Inter'] flex items-center gap-2.5 whitespace-nowrap shrink-0">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5" stroke="#FF8A57" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span>No approval or offer</span>
          </div>

          <div className="px-5 py-3 rounded-full bg-white/[0.07] border border-white/[0.14] text-white text-sm md:text-base font-medium font-['Inter'] flex items-center gap-2.5 whitespace-nowrap shrink-0">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5" stroke="#FF8A57" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span>No repeat reminders</span>
          </div>
        </div>
      </div>
    </section>
  );
};
