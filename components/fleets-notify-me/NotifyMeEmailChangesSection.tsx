import React from "react";

export const NotifyMeEmailChangesSection = () => {
  return (
    <section className="w-full px-4 md:px-10 lg:px-24 py-20 bg-[#12131C] flex flex-col items-center text-white">
      <div className="w-full max-w-7xl flex flex-col gap-10">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold font-['Space_Grotesk'] leading-tight text-white">
            We only email when something
            <br />
            changes
          </h2>
          <p className="mt-3 text-[#B7B9C8] text-sm md:text-base font-normal font-['Inter'] leading-6 max-w-[520px]">
            If one change matches several of your choices, you’ll get
            <br className="hidden sm:inline" />
            one email, not several. Each email links to the right next
            <br className="hidden sm:inline" />
            step at that time.
          </p>
        </div>

        <div className="rounded-[24px] border border-white/10 bg-[#181D2A]/60 flex flex-col lg:flex-row justify-between items-stretch overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {/* Card 1: Applications open */}
          <div className="flex-1 p-6 md:p-7 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M14 3H6V21H18V7L14 3Z" stroke="#8FA8FF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M14 3V7H18M9 13H15M9 17H13" stroke="#8FA8FF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <h3 className="text-white text-base md:text-lg font-semibold font-['Space_Grotesk']">
                Applications open
              </h3>
              <p className="text-[#B7B9C8] text-xs md:text-sm font-normal font-['Inter'] leading-5">
                Your market starts accepting partner applications.
              </p>
            </div>
            <span className="text-[#8FA8FF] text-xs font-semibold font-['Inter']">
              Links to: Start application
            </span>
          </div>

          {/* Card 2: Partnership intake opens */}
          <div className="flex-1 p-6 md:p-7 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 11L10 8L14 10L17 7L21 11L15 17L12 15L9 18L3 12L7 11Z" stroke="#8FA8FF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <h3 className="text-white text-base md:text-lg font-semibold font-['Space_Grotesk'] leading-snug">
                Partnership intake
                <br />
                opens
              </h3>
              <p className="text-[#B7B9C8] text-xs md:text-sm font-normal font-['Inter'] leading-5">
                Partnerships starts taking enquiries in your market.
              </p>
            </div>
            <span className="text-[#8FA8FF] text-xs font-semibold font-['Inter']">
              Links to: Contact Partnerships
            </span>
          </div>

          {/* Card 3: Integration intake opens */}
          <div className="flex-1 p-6 md:p-7 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 7L3 12L8 17M16 7L21 12L16 17M13.5 5L10.5 19" stroke="#8FA8FF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <h3 className="text-white text-base md:text-lg font-semibold font-['Space_Grotesk'] leading-snug">
                Integration intake
                <br />
                opens
              </h3>
              <p className="text-[#B7B9C8] text-xs md:text-sm font-normal font-['Inter'] leading-5">
                A route opens for dispatch and technology partners.
              </p>
            </div>
            <span className="text-[#8FA8FF] text-xs font-semibold font-['Inter']">
              Links to: Integration contact
            </span>
          </div>

          {/* Card 4: Specialist or airport opening */}
          <div className="flex-1 p-6 md:p-7 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10.5 13.4999L3 10.9999L4.5 9.4999L11.5 10.4999L15.5 5.9999C16.3 5.1999 17.7 5.1999 18.5 5.9999C19.3 6.7999 19.3 8.1999 18.5 8.9999L14 12.9999L15 19.9999L13.5 20.9999L11 13.4999" stroke="#8FA8FF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <h3 className="text-white text-base md:text-lg font-semibold font-['Space_Grotesk'] leading-snug">
                Specialist or airport
                <br />
                opening
              </h3>
              <p className="text-[#B7B9C8] text-xs md:text-sm font-normal font-['Inter'] leading-5">
                A specialist, accessible or airport category opens.
              </p>
            </div>
            <span className="text-[#8FA8FF] text-xs font-semibold font-['Inter']">
              Links to: The matching route
            </span>
          </div>

          {/* Card 5: Nothing changes */}
          <div className="flex-1 p-6 md:p-7 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z" stroke="#8FB0FF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M8 12H16" stroke="#8FB0FF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <h3 className="text-white text-base md:text-lg font-semibold font-['Space_Grotesk']">
                Nothing changes
              </h3>
              <p className="text-[#B7B9C8] text-xs md:text-sm font-normal font-['Inter'] leading-5">
                No email. We don’t send reminders or newsletters from this sign-up.
              </p>
            </div>
            <span className="text-[#6A6D7C] text-xs font-semibold font-['Inter']">
              No message sent
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
