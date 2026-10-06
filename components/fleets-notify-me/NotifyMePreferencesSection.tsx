import React from "react";

export const NotifyMePreferencesSection = () => {
  return (
    <section className="w-full px-4 md:px-10 lg:px-24 py-20 bg-[#EEF2FB] flex justify-center">
      <div className="w-full max-w-7xl flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* Left text column */}
        <div className="w-full lg:w-1/2 flex flex-col gap-4">
          <h2 className="text-[#12131C] text-3xl md:text-5xl font-bold font-['Space_Grotesk'] leading-[1.15]">
            Change your mind any
            <br />
            time
          </h2>
          <p className="text-[#4F5262] text-base font-normal font-['Inter'] leading-7 max-w-[500px]">
            Every update email has a link to manage your preferences
            <br className="hidden sm:inline" />
            or unsubscribe in one click. Signing up again with the
            <br className="hidden sm:inline" />
            same email updates your existing preferences instead of
            <br className="hidden sm:inline" />
            creating a new sign-up.
          </p>
        </div>

        {/* Right Preferences Card */}
        <div className="w-full lg:w-[580px] p-8 md:p-10 rounded-[32px] bg-white shadow-[0px_20px_50px_0px_rgba(36,87,255,0.08)] flex flex-col gap-6">
          <div className="pb-5 border-b border-[#E5E7EB] flex justify-between items-center">
            <div>
              <p className="text-[#6A6D7C] text-xs font-normal font-['Inter']">Updates for</p>
              <p className="text-[#12131C] text-base md:text-lg font-bold font-['Inter'] mt-0.5">
                m•••@bayline.co
              </p>
            </div>
            <div className="px-3.5 py-1.5 rounded-full bg-[#F4F6FC] text-[#0B6E58] text-xs font-semibold font-['Inter'] flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-[#0B6E58]" />
              Active
            </div>
          </div>

          <div className="flex flex-col divide-y divide-[#E5E7EB]">
            <div className="py-4 flex items-center gap-4">
              <span className="w-24 text-[#6A6D7C] text-sm font-normal font-['Inter']">Market</span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#EEF2FB] text-[#2457FF] text-xs font-medium font-['Inter']">
                Seattle, United States
              </span>
            </div>

            <div className="py-4 flex items-start gap-4">
              <span className="w-24 text-[#6A6D7C] text-sm font-normal font-['Inter'] pt-1">Updates</span>
              <div className="flex flex-wrap gap-2">
                <span className="px-3.5 py-1.5 rounded-full bg-[#EEF2FB] text-[#2457FF] text-xs font-medium font-['Inter']">
                  Applications opening
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-[#EEF2FB] text-[#2457FF] text-xs font-medium font-['Inter']">
                  Airport or scheduled capacity
                </span>
              </div>
            </div>

            <div className="py-4 flex items-center gap-4">
              <span className="w-24 text-[#6A6D7C] text-sm font-normal font-['Inter']">Language</span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#EEF2FB] text-[#2457FF] text-xs font-medium font-['Inter']">
                English
              </span>
            </div>
          </div>

          <div className="pt-2 flex items-center gap-3 flex-wrap">
            <button className="px-7 py-3 bg-[#2457FF] hover:bg-[#1E45D9] text-white text-base font-semibold font-['Inter'] rounded-full transition-colors cursor-pointer">
              Edit preferences
            </button>
            <button className="px-7 py-3 bg-white border border-[#D1D5DB] hover:border-gray-400 text-[#12131C] text-base font-semibold font-['Inter'] rounded-full transition-colors cursor-pointer">
              Unsubscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
