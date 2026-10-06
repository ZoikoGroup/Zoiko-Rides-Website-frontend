import React from "react";
import Link from "next/link";

export const NotifyMeFormSection = () => {
  return (
    <section className="w-full px-4 md:px-10 lg:px-24 py-16 md:py-20 bg-white flex justify-center">
      <div className="w-full max-w-[1240px] flex flex-col lg:flex-row items-start gap-8">
        {/* Main Form Box */}
        <div className="flex-1 w-full bg-white rounded-[32px] border border-[#E5E7EB] p-6 sm:p-10 md:p-12 shadow-xs">
          <h2 className="text-[#12131C] text-3xl md:text-4xl font-bold font-['Space_Grotesk'] leading-tight">
            What should we tell you about?
          </h2>
          <p className="mt-2 text-[#4F5262] text-sm md:text-base font-normal font-['Inter']">
            Takes about a minute. We only ask for what we need to send the right update.
          </p>

          {/* Error Banner */}
          <div className="mt-6 p-4 sm:p-5 rounded-2xl border border-[#B42318] bg-[#FFF5F5] flex flex-col gap-2.5">
            <div className="flex items-center gap-2 text-[#B42318] font-bold font-['Space_Grotesk'] text-base">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
                <path d="M10 17.5C14.1421 17.5 17.5 14.1421 17.5 10C17.5 5.85786 14.1421 2.5 10 2.5C5.85786 2.5 2.5 5.85786 2.5 10C2.5 14.1421 5.85786 17.5 10 17.5Z" stroke="#B42318" strokeWidth="1.66667" strokeLinecap="round"/>
                <path d="M10 5.8335V10.8335M10 13.7502V14.1668" stroke="#B42318" strokeWidth="1.66667" strokeLinecap="round"/>
              </svg>
              Fix these to continue
            </div>
            <ul className="pl-6 list-disc text-[#B42318] text-sm font-semibold font-['Inter'] space-y-1">
              <li>
                <span className="underline cursor-pointer">Enter your organization name.</span>
              </li>
              <li>
                <span className="underline cursor-pointer">Enter your work email.</span>
              </li>
              <li>
                <span className="underline cursor-pointer">{"Confirm you\u2019d like to receive these updates."}</span>
              </li>
            </ul>
          </div>

          {/* Step 1: Market */}
          <div className="mt-8 pt-8 border-t border-[#E5E7EB]">
            <div className="flex items-center gap-3">
              <span className="flex size-7 items-center justify-center rounded-full bg-[#12131C] text-white text-xs font-bold font-['Space_Grotesk']">
                1
              </span>
              <h3 className="text-[#12131C] text-lg font-bold font-['Space_Grotesk']">
                Market
              </h3>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-[#12131C] text-sm font-semibold font-['Inter']">
                  Country or territory
                </label>
                <div className="relative">
                  <select className="w-full h-12 px-4 pr-10 rounded-xl border border-[#D1D5DB] bg-white text-base font-medium font-['Inter'] text-[#12131C] appearance-none focus:outline-none focus:border-blue-600 cursor-pointer">
                    <option>United States</option>
                  </select>
                  <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                      <path d="M1 1L5 5L9 1" stroke="#12131C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[#12131C] text-sm font-semibold font-['Inter']">
                  City or region
                </label>
                <div className="relative">
                  <select className="w-full h-12 px-4 pr-10 rounded-xl border border-[#D1D5DB] bg-white text-base font-medium font-['Inter'] text-[#12131C] appearance-none focus:outline-none focus:border-blue-600 cursor-pointer">
                    <option>Seattle</option>
                  </select>
                  <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                      <path d="M1 1L5 5L9 1" stroke="#12131C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Step 2: Updates you want */}
          <div className="mt-8 pt-8 border-t border-[#E5E7EB]">
            <div className="flex items-center gap-3">
              <span className="flex size-7 items-center justify-center rounded-full bg-[#12131C] text-white text-xs font-bold font-['Space_Grotesk']">
                2
              </span>
              <h3 className="text-[#12131C] text-lg font-bold font-['Space_Grotesk']">
                Updates you want
              </h3>
            </div>
            <p className="text-gray-500 text-xs font-normal font-['Inter'] mt-1">
              Choose all that apply.
            </p>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {/* Card 1 (Active) */}
              <div className="p-5 rounded-2xl border-2 border-[#2457FF] bg-[#F8FAFF] flex flex-col justify-between gap-4 cursor-pointer min-h-[140px]">
                <div className="flex justify-between items-start">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14 3H6V21H18V7L14 3Z" stroke="#2457FF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M14 3V7H18M9 13H15M9 17H13" stroke="#2457FF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <div className="size-5 rounded bg-[#2457FF] flex items-center justify-center">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1.5 5L4 7.5L8.5 2.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                </div>
                <div>
                  <h4 className="text-[#12131C] text-base font-bold font-['Inter']">
                    Applications opening
                  </h4>
                  <p className="text-gray-500 text-xs font-normal font-['Inter'] mt-1">
                    When you can apply in this market
                  </p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="p-5 rounded-2xl border border-[#D1D5DB] bg-white hover:border-gray-400 flex flex-col justify-between gap-4 cursor-pointer min-h-[140px] transition-colors">
                <div className="flex justify-between items-start">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7 11L10 8L14 10L17 7L21 11L15 17L12 15L9 18L3 12L7 11Z" stroke="#2457FF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <div className="size-5 rounded border border-[#D1D5DB]" />
                </div>
                <div>
                  <h4 className="text-[#12131C] text-base font-bold font-['Inter']">
                    Partnership intake
                  </h4>
                  <p className="text-gray-500 text-xs font-normal font-['Inter'] mt-1">
                    When Partnerships starts taking enquiries
                  </p>
                </div>
              </div>

              {/* Card 3 */}
              <div className="p-5 rounded-2xl border border-[#D1D5DB] bg-white hover:border-gray-400 flex flex-col justify-between gap-4 cursor-pointer min-h-[140px] transition-colors">
                <div className="flex justify-between items-start">
                  <svg width="20" height="20" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7.33333 6.41683L2.75 11.0002L7.33333 15.5835M14.6667 6.41683L19.25 11.0002L14.6667 15.5835M12.375 4.5835L9.625 17.4168" stroke="#2457FF" strokeWidth="1.55833" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <div className="size-5 rounded border border-[#D1D5DB]" />
                </div>
                <div>
                  <h4 className="text-[#12131C] text-base font-bold font-['Inter']">
                    Integration opportunities
                  </h4>
                  <p className="text-gray-500 text-xs font-normal font-['Inter'] mt-1">
                    For dispatch and technology partners
                  </p>
                </div>
              </div>

              {/* Card 4 */}
              <div className="p-5 rounded-2xl border border-[#D1D5DB] bg-white hover:border-gray-400 flex flex-col justify-between gap-4 cursor-pointer min-h-[140px] transition-colors">
                <div className="flex justify-between items-start">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10.5 13.4999L3 10.9999L4.5 9.4999L11.5 10.4999L15.5 5.9999C16.3 5.1999 17.7 5.1999 18.5 5.9999C19.3 6.7999 19.3 8.1999 18.5 8.9999L14 12.9999L15 19.9999L13.5 20.9999L11 13.4999" stroke="#2457FF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <div className="size-5 rounded border border-[#D1D5DB]" />
                </div>
                <div>
                  <h4 className="text-[#12131C] text-base font-bold font-['Inter']">
                    Airport or scheduled capacity
                  </h4>
                  <p className="text-gray-500 text-xs font-normal font-['Inter'] mt-1">
                    For airport and scheduled operators
                  </p>
                </div>
              </div>

              {/* Card 5 */}
              <div className="p-5 rounded-2xl border border-[#D1D5DB] bg-white hover:border-gray-400 flex flex-col justify-between gap-4 cursor-pointer min-h-[140px] transition-colors">
                <div className="flex justify-between items-start">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="4" r="2" stroke="#2457FF" strokeWidth="1.7"/>
                    <path d="M19 13v-2a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2v8" stroke="#2457FF" strokeWidth="1.7" strokeLinecap="round"/>
                    <path d="M15 15a4 4 0 1 1-8 0" stroke="#2457FF" strokeWidth="1.7" strokeLinecap="round"/>
                  </svg>
                  <div className="size-5 rounded border border-[#D1D5DB]" />
                </div>
                <div>
                  <h4 className="text-[#12131C] text-base font-bold font-['Inter']">
                    Accessibility or specialist
                  </h4>
                  <p className="text-gray-500 text-xs font-normal font-['Inter'] mt-1">
                    For accessible and specialist services
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Step 3: About you */}
          <div className="mt-8 pt-8 border-t border-[#E5E7EB]">
            <div className="flex items-center gap-3">
              <span className="flex size-7 items-center justify-center rounded-full bg-[#12131C] text-white text-xs font-bold font-['Space_Grotesk']">
                3
              </span>
              <h3 className="text-[#12131C] text-lg font-bold font-['Space_Grotesk']">
                About you
              </h3>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Organization name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[#12131C] text-sm font-semibold font-['Inter']">
                  Organization name
                </label>
                <input
                  type="text"
                  className="w-full h-12 px-4 rounded-xl border border-[#B42318] bg-white text-base font-normal font-['Inter'] focus:outline-none"
                />
                <div className="flex items-center gap-1.5 text-[#B42318] text-xs font-medium font-['Inter'] mt-0.5">
                  <span className="flex size-3.5 items-center justify-center rounded-full bg-[#B42318] text-white text-[10px] font-bold">
                    !
                  </span>
                  Enter your organization name.
                </div>
              </div>

              {/* Organization type */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-1.5">
                  <label className="text-[#12131C] text-sm font-semibold font-['Inter']">
                    Organization type
                  </label>
                  <span className="text-gray-400 text-xs font-normal font-['Inter']">Optional</span>
                </div>
                <div className="relative">
                  <select className="w-full h-12 px-4 pr-10 rounded-xl border border-[#D1D5DB] bg-white text-base font-medium font-['Inter'] text-[#12131C] appearance-none focus:outline-none focus:border-blue-600 cursor-pointer">
                    <option>Select a type</option>
                  </select>
                  <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                      <path d="M1 1L5 5L9 1" stroke="#12131C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Work email */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[#12131C] text-sm font-semibold font-['Inter']">
                  Work email
                </label>
                <input
                  type="email"
                  className="w-full h-12 px-4 rounded-xl border border-[#B42318] bg-white text-base font-normal font-['Inter'] focus:outline-none"
                />
                <div className="flex items-center gap-1.5 text-[#B42318] text-xs font-medium font-['Inter'] mt-0.5">
                  <span className="flex size-3.5 items-center justify-center rounded-full bg-[#B42318] text-white text-[10px] font-bold">
                    !
                  </span>
                  Enter your work email.
                </div>
              </div>

              {/* Preferred language */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-1.5">
                  <label className="text-[#12131C] text-sm font-semibold font-['Inter']">
                    Preferred language
                  </label>
                  <span className="text-gray-400 text-xs font-normal font-['Inter']">Optional</span>
                </div>
                <div className="relative">
                  <select className="w-full h-12 px-4 pr-10 rounded-xl border border-[#D1D5DB] bg-white text-base font-medium font-['Inter'] text-[#12131C] appearance-none focus:outline-none focus:border-blue-600 cursor-pointer">
                    <option>English</option>
                  </select>
                  <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                      <path d="M1 1L5 5L9 1" stroke="#12131C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Approximate fleet size */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-1.5">
                  <label className="text-[#12131C] text-sm font-semibold font-['Inter']">
                    Approximate fleet size
                  </label>
                  <span className="text-gray-400 text-xs font-normal font-['Inter']">Optional</span>
                </div>
                <div className="relative">
                  <select className="w-full h-12 px-4 pr-10 rounded-xl border border-[#D1D5DB] bg-white text-base font-medium font-['Inter'] text-[#12131C] appearance-none focus:outline-none focus:border-blue-600 cursor-pointer">
                    <option>Select a range</option>
                  </select>
                  <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                      <path d="M1 1L5 5L9 1" stroke="#12131C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
                <p className="text-gray-400 text-xs font-normal font-['Inter'] mt-0.5">
                  Helps us send updates that fit your size. It isn't assessed.
                </p>
              </div>
            </div>
          </div>

          {/* Step 4: Your consent */}
          <div className="mt-8 pt-8 border-t border-[#E5E7EB]">
            <div className="flex items-center gap-3">
              <span className="flex size-7 items-center justify-center rounded-full bg-[#12131C] text-white text-xs font-bold font-['Space_Grotesk']">
                4
              </span>
              <h3 className="text-[#12131C] text-lg font-bold font-['Space_Grotesk']">
                Your consent
              </h3>
            </div>

            <div className="mt-5 flex flex-col gap-2">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  className="size-5 rounded border-[#D1D5DB] text-blue-600 focus:ring-blue-500 mt-0.5"
                />
                <span className="text-[#12131C] text-sm md:text-base font-normal font-['Inter'] leading-6">
                  {"Email me when the updates I\u2019ve chosen become available in my selected market. I can unsubscribe at any time."}
                </span>
              </label>

              <div className="flex items-center gap-1.5 text-[#B42318] text-xs font-medium font-['Inter'] mt-1 pl-8">
                <span className="flex size-3.5 items-center justify-center rounded-full bg-[#B42318] text-white text-[10px] font-bold">
                  !
                </span>
                {"Confirm you\u2019d like to receive these updates."}
              </div>

              <p className="text-gray-500 text-xs font-normal font-['Inter'] mt-3 pl-8">
                {"We\u2019ll use your details only for these updates. Read our\u00a0"}
                <Link href="/privacy-policy" className="text-[#2457FF] underline">
                  privacy notice
                </Link>
                .
              </p>
            </div>
          </div>

          {/* Submit Actions */}
          <div className="mt-8 pt-8 border-t border-[#E5E7EB] flex items-center gap-6 flex-wrap">
            <button className="px-7 py-3.5 bg-[#2457FF] hover:bg-[#1E45D9] text-white rounded-full font-semibold font-['Inter'] text-base transition-colors cursor-pointer">
              Notify me
            </button>
            <Link
              href="/fleets-and-transport-partners"
              className="text-[#2457FF] hover:underline font-semibold font-['Inter'] text-sm md:text-base"
            >
              Back to Fleets &amp; Transport Partners
            </Link>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-full lg:w-[340px] flex flex-col gap-6 shrink-0">
          <div className="h-60 rounded-[32px] overflow-hidden shadow-xs">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="w-full h-full object-cover"
              src="/fleets-notify-me/Passenger working in the back seat of a car.png"
              alt="Passenger working in car"
            />
          </div>

          {/* What this is card */}
          <div className="p-6 rounded-[24px] border border-[#E5E7EB] bg-white flex flex-col gap-3.5">
            <h3 className="text-[#12131C] text-base font-bold font-['Space_Grotesk']">
              What this is
            </h3>
            <ul className="space-y-3 text-sm font-normal font-['Inter'] text-[#12131C]">
              <li className="flex items-start gap-2.5">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 mt-0.5" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 8L6.5 11.5L13 4.5" stroke="#16A34A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>One email if a chosen update becomes available</span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 mt-0.5" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 8L6.5 11.5L13 4.5" stroke="#16A34A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>For the market and updates you pick</span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 mt-0.5" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 8L6.5 11.5L13 4.5" stroke="#16A34A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>Easy to change or cancel</span>
              </li>
            </ul>
          </div>

          {/* What this isnt card */}
          <div className="p-6 rounded-[24px] border border-orange-200/60 bg-[#FFF9F6] flex flex-col gap-3.5">
            <h3 className="text-[#12131C] text-base font-bold font-['Space_Grotesk']">
              {"What this isn\u2019t"}
            </h3>
            <ul className="space-y-3 text-sm font-normal font-['Inter'] text-[#12131C]">
              <li className="flex items-start gap-2.5">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 mt-0.5" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 4L12 12M12 4L4 12" stroke="#EF4444" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>An application</span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 mt-0.5" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 4L12 12M12 4L4 12" stroke="#EF4444" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>A place in a queue or waitlist</span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 mt-0.5" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 4L12 12M12 4L4 12" stroke="#EF4444" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>Priority over other applicants</span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 mt-0.5" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 4L12 12M12 4L4 12" stroke="#EF4444" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>A promise a market will open</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};


