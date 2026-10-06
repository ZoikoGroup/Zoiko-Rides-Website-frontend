import React from "react";

export const LearnMoreFooterSection = () => {
  return (
    <React.Fragment>
      <div className="self-stretch w-[1440px] h-[1341px] pt-14 pb-7 bg-zinc-900 flex flex-col justify-center items-center">
        <div className="w-full max-w-[1240px] px-7 flex flex-col justify-start items-start">
          {/* logo + intro */}
          <div className="size- px-3.5 py-2 bg-white rounded-lg inline-flex justify-start items-center">
            <img
              className="w-40 h-6 max-w-[1240px] relative"
              src="/fleets-learn-more/SVG (3).svg"
              alt="Zoiko Rides logo"
            />
          </div>

          <div className="w-[480px] max-w-[480px] pt-4 flex flex-col justify-start items-start">
            <p className="justify-center text-zinc-400 text-xs font-normal font-['Inter'] leading-5">
              Your ride, right when you need it. The footer below is the full extension of the
              <br />
              top navigation — every rider, driver, business, safety and support journey
              <br />
              continues here, alongside company and legal information.
            </p>
          </div>

          {/* footer columns */}
          <div className="self-stretch pt-6 pb-10 inline-flex flex-col justify-start items-start">
            {/* RIDE */}
            <div className="self-stretch inline-flex flex-col justify-start items-start">
              <div className="self-stretch pb-3.5 inline-flex justify-start items-center">
                <div className="size- flex justify-start items-end gap-1.5">
                  <span className="justify-center text-white text-xs font-bold font-['Inter'] uppercase tracking-wide">
                    RIDE
                  </span>
                </div>
              </div>
              <div className="self-stretch flex flex-col justify-start items-start gap-2">
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Get a ride
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    How it works
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Download app
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Fare &amp; quote guide
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Rider support
                  </span>
                </div>
              </div>
            </div>

            {/* RIDE OPTIONS */}
            <div className="self-stretch pb-24 inline-flex flex-col justify-start items-start">
              <div className="self-stretch pb-3.5 inline-flex justify-start items-center">
                <div className="size- flex justify-start items-end gap-1.5">
                  <span className="justify-center text-white text-xs font-bold font-['Inter'] uppercase tracking-wide">
                    RIDE OPTIONS
                  </span>
                </div>
              </div>
              <div className="self-stretch flex flex-col justify-start items-start gap-2">
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Live market products
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Compare ride options
                  </span>
                </div>
              </div>
            </div>

            {/* SCHEDULE & AIRPORTS */}
            <div className="self-stretch pb-7 inline-flex flex-col justify-start items-start">
              <div className="self-stretch pb-3.5 inline-flex justify-start items-center">
                <div className="size- flex justify-start items-end gap-1.5">
                  <span className="justify-center text-white text-xs font-bold font-['Inter'] uppercase tracking-wide">
                    SCHEDULE &amp; AIRPORTS
                  </span>
                </div>
              </div>
              <div className="self-stretch flex flex-col justify-start items-start gap-2">
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Schedule a ride
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Airport rides
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Pickup guide
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Airports served
                  </span>
                </div>
              </div>
            </div>

            {/* DRIVE */}
            <div className="self-stretch pb-7 inline-flex flex-col justify-start items-start">
              <div className="self-stretch pb-3.5 inline-flex justify-start items-center">
                <div className="size- flex justify-start items-end gap-1.5">
                  <span className="justify-center text-white text-xs font-bold font-['Inter'] uppercase tracking-wide">
                    DRIVE
                  </span>
                </div>
              </div>
              <div className="self-stretch flex flex-col justify-start items-start gap-2">
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Start driving
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    How driving works
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Application
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Requirements
                  </span>
                </div>
              </div>
            </div>

            {/* DRIVER RESOURCES */}
            <div className="self-stretch inline-flex flex-col justify-start items-start">
              <div className="self-stretch pb-3.5 inline-flex justify-start items-center">
                <div className="size- flex justify-start items-end gap-1.5">
                  <span className="justify-center text-white text-xs font-bold font-['Inter'] uppercase tracking-wide">
                    DRIVER RESOURCES
                  </span>
                </div>
              </div>
              <div className="self-stretch flex flex-col justify-start items-start gap-2">
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Driver app
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Safety
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Earnings &amp; payments
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Account
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Support
                  </span>
                </div>
              </div>
            </div>

            {/* FLEETS & PARTNERS */}
            <div className="self-stretch inline-flex flex-col justify-start items-start">
              <div className="self-stretch pb-3.5 inline-flex justify-start items-center">
                <div className="size- flex justify-start items-end gap-1.5">
                  <span className="justify-center text-white text-xs font-bold font-['Inter'] uppercase tracking-wide">
                    FLEETS &amp; PARTNERS
                  </span>
                </div>
              </div>
              <div className="self-stretch flex flex-col justify-start items-start gap-2">
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Fleet operators
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Transport partners
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Requirements
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Enquiries
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Support
                  </span>
                </div>
              </div>
            </div>

            {/* BUSINESS */}
            <div className="self-stretch pb-7 inline-flex flex-col justify-start items-start">
              <div className="self-stretch pb-3.5 inline-flex justify-start items-center">
                <div className="size- flex justify-start items-end gap-1.5">
                  <span className="justify-center text-white text-xs font-bold font-['Inter'] uppercase tracking-wide">
                    BUSINESS
                  </span>
                </div>
              </div>
              <div className="self-stretch flex flex-col justify-start items-start gap-2">
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Business overview
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Employee travel
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Guest travel
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Airport travel
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Support
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Talk to sales
                  </span>
                </div>
              </div>
            </div>

            {/* SAFETY & ACCESSIBILITY */}
            <div className="self-stretch pb-4 inline-flex flex-col justify-start items-start">
              <div className="self-stretch pb-3.5 inline-flex justify-start items-center">
                <div className="w-44 h-7 relative">
                  <div className="left-[0.17px] top-[1px] absolute justify-center text-white text-xs font-bold font-['Inter'] uppercase tracking-wide">
                    SAFETY &amp;
                  </div>
                  <div className="left-0 top-[15px] absolute justify-center text-white text-xs font-bold font-['Inter'] uppercase tracking-wide">
                    ACCESSIBILITY
                  </div>
                </div>
              </div>
              <div className="self-stretch flex flex-col justify-start items-start gap-2">
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Safety overview
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Rider safety
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Driver safety
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Accessibility
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Community guidelines
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Report an issue
                  </span>
                </div>
              </div>
            </div>

            {/* WHERE WE RIDE */}
            <div className="self-stretch pb-7 inline-flex flex-col justify-start items-start">
              <div className="self-stretch pb-3.5 inline-flex justify-start items-center">
                <div className="size- flex justify-start items-end gap-1.5">
                  <span className="justify-center text-white text-xs font-bold font-['Inter'] uppercase tracking-wide">
                    WHERE WE RIDE
                  </span>
                </div>
              </div>
              <div className="self-stretch flex flex-col justify-start items-start gap-2">
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Launch market
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Coverage area
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Airports
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Ride locally
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Drive locally
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Join waitlist
                  </span>
                </div>
              </div>
            </div>

            {/* HELP & SUPPORT */}
            <div className="self-stretch pb-7 inline-flex flex-col justify-start items-start">
              <div className="self-stretch pb-3.5 inline-flex justify-start items-center">
                <div className="size- flex justify-start items-end gap-1.5">
                  <span className="justify-center text-white text-xs font-bold font-['Inter'] uppercase tracking-wide">
                    HELP &amp; SUPPORT
                  </span>
                </div>
              </div>
              <div className="self-stretch flex flex-col justify-start items-start gap-2">
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Help centre
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Rider support
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Driver support
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Lost item
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Payments
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Contact
                  </span>
                </div>
              </div>
            </div>

            {/* COMPANY */}
            <div className="self-stretch pb-14 inline-flex flex-col justify-start items-start">
              <div className="self-stretch pb-3.5 inline-flex justify-start items-center">
                <div className="size- flex justify-start items-end gap-1.5">
                  <span className="justify-center text-white text-xs font-bold font-['Inter'] uppercase tracking-wide">
                    COMPANY
                  </span>
                </div>
              </div>
              <div className="self-stretch flex flex-col justify-start items-start gap-2">
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    About
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Careers
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Newsroom
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Contact
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Group website
                  </span>
                </div>
              </div>
            </div>

            {/* LEGAL & PRIVACY */}
            <div className="self-stretch inline-flex flex-col justify-start items-start">
              <div className="self-stretch pb-3.5 inline-flex justify-start items-center">
                <div className="size- flex justify-start items-end gap-1.5">
                  <span className="justify-center text-white text-xs font-bold font-['Inter'] uppercase tracking-wide">
                    LEGAL &amp; PRIVACY
                  </span>
                </div>
              </div>
              <div className="self-stretch flex flex-col justify-start items-start gap-2">
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Terms
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Privacy
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Cookies
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Cookie settings
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Accessibility statement
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Regulatory disclosures
                  </span>
                </div>
                <div className="self-stretch pt-[2.50px] flex flex-col justify-start items-start">
                  <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-4">
                    Intellectual property
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* app + social row */}
          <div className="self-stretch py-7 border-t border-slate-800 inline-flex justify-center items-start gap-7">
            <div className="flex-1 pt-6 inline-flex flex-col justify-start items-start gap-3.5">
              <div className="self-stretch flex flex-col justify-start items-start">
                <div className="self-stretch justify-center text-zinc-400 text-xs font-bold font-['Inter'] uppercase tracking-wide">
                  GET THE APP
                </div>
              </div>
              <div className="self-stretch inline-flex justify-start items-center gap-2.5">
                <div className="size- px-3.5 py-2.5 bg-gray-900 rounded-xl outline outline-1 outline-offset-[-1px] outline-slate-800 flex justify-start items-center gap-2">
                  <div className="size-5 relative overflow-hidden">
                    <div className="size-4 left-[0.59px] top-[1.58px] absolute bg-white" />
                  </div>
                  <div className="w-20 h-6 relative">
                    <div className="left-0 top-[-1px] absolute justify-center text-zinc-400 text-[9.50px] font-normal font-['Inter'] leading-3">
                      Download on the
                    </div>
                    <div className="left-0 top-[9.92px] absolute justify-center text-white text-xs font-bold font-['Inter'] leading-4">
                      App Store
                    </div>
                  </div>
                </div>
                <div className="size- px-3.5 py-2.5 bg-gray-900 rounded-xl outline outline-1 outline-offset-[-1px] outline-slate-800 flex justify-start items-center gap-2">
                  <div className="size-5 relative overflow-hidden">
                    <div className="size-3.5 left-[2.38px] top-[2.06px] absolute bg-white" />
                  </div>
                  <div className="w-20 h-6 relative">
                    <div className="w-20 pb-px left-0 top-[-1px] absolute inline-flex flex-col justify-start items-start">
                      <div className="justify-center text-zinc-400 text-[9.50px] font-normal font-['Inter'] leading-3">
                        Get it on
                      </div>
                    </div>
                    <div className="left-0 top-[9.92px] absolute justify-center text-white text-xs font-bold font-['Inter'] leading-4">
                      Google Play
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 pt-6 pb-4 inline-flex flex-col justify-start items-start gap-3.5">
              <div className="self-stretch flex flex-col justify-start items-start">
                <div className="self-stretch justify-center text-zinc-400 text-xs font-bold font-['Inter'] uppercase tracking-wide">
                  FOLLOW ZOIKO RIDES
                </div>
              </div>
              <div className="self-stretch inline-flex justify-start items-start gap-2.5">
                <div className="size-9 bg-gray-900 rounded-2xl outline outline-1 outline-offset-[-1px] outline-slate-800 flex justify-center items-center">
                  <div className="size-4 relative overflow-hidden">
                    <div className="w-3.5 h-3 left-[1.65px] top-[2.33px] absolute bg-neutral-300" />
                  </div>
                </div>
                <div className="size-9 bg-gray-900 rounded-2xl outline outline-1 outline-offset-[-1px] outline-slate-800 flex justify-center items-center">
                  <div className="size-4 relative overflow-hidden">
                    <div className="size-3.5 left-[1.33px] top-[1.33px] absolute bg-neutral-300" />
                  </div>
                </div>
                <div className="size-9 bg-gray-900 rounded-2xl outline outline-1 outline-offset-[-1px] outline-slate-800 flex justify-center items-center">
                  <div className="size-4 relative overflow-hidden">
                    <div className="w-1.5 h-3 left-[5.33px] top-[2.27px] absolute bg-neutral-300" />
                  </div>
                </div>
                <div className="size-9 bg-gray-900 rounded-2xl outline outline-1 outline-offset-[-1px] outline-slate-800 flex justify-center items-center">
                  <div className="size-4 relative overflow-hidden">
                    <div className="size-3 left-[2px] top-[2px] absolute bg-neutral-300" />
                  </div>
                </div>
                <div className="size-9 bg-gray-900 rounded-2xl outline outline-1 outline-offset-[-1px] outline-slate-800 flex justify-center items-center">
                  <div className="size-4 relative overflow-hidden">
                    <div className="w-3.5 h-3 left-[0.80px] top-[2.40px] absolute bg-neutral-300" />
                  </div>
                </div>
                <div className="size-9 bg-gray-900 rounded-2xl outline outline-1 outline-offset-[-1px] outline-slate-800 flex justify-center items-center">
                  <div className="size-4 relative overflow-hidden">
                    <div className="w-3 h-3.5 left-[2.80px] top-[1.33px] absolute bg-neutral-300" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* headquarters */}
          <div className="self-stretch py-7 inline-flex justify-center items-start gap-7">
            <div className="flex-1 pt-6 pb-px inline-flex flex-col justify-start items-start gap-2.5">
              <div className="self-stretch flex flex-col justify-start items-start">
                <div className="self-stretch justify-center text-indigo-600 text-xs font-bold font-['Inter'] uppercase tracking-wide">
                  GLOBAL HEADQUARTERS
                </div>
              </div>
              <div className="self-stretch pb-[2.70px] flex flex-col justify-start items-start">
                <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-5">
                  1401 21st Street, Suite R Sacramento,
                  <br />
                  CA 95811 United States
                </span>
              </div>
            </div>
            <div className="flex-1 pt-6 pb-px inline-flex flex-col justify-start items-start gap-2.5">
              <div className="self-stretch flex flex-col justify-start items-start">
                <div className="self-stretch justify-center text-indigo-600 text-xs font-bold font-['Inter'] uppercase tracking-wide">
                  EUROPEAN HEADQUARTERS
                </div>
              </div>
              <div className="self-stretch pb-[2.70px] flex flex-col justify-start items-start">
                <span className="self-stretch justify-center text-neutral-300 text-xs font-normal font-['Inter'] leading-5">
                  167-169 Great Portland Street, 5th Floor
                  <br />
                  London W1W 5PF United Kingdom
                </span>
              </div>
            </div>
          </div>

          <div className="self-stretch h-0 py-6" />

          {/* bottom links + copyright */}
          <div className="self-stretch pt-6 border-t border-slate-800 flex flex-col justify-start items-start gap-4">
            <div className="self-stretch inline-flex justify-between items-start gap-7">
              <div className="flex-1 inline-flex flex-col justify-start items-start gap-2">
                <div className="self-stretch justify-center text-zinc-400 text-xs font-normal font-['Inter']">
                  © 2026 Zoiko Rides. A Zoiko Group business. All rights reserved.
                </div>
                <div className="self-stretch justify-center text-zinc-400 text-xs font-normal font-['Inter']">
                  Zoiko Rides is a trading name for Zoiko Mobility Inc, a wholly owned subsidiary of Zoiko Group Inc. | Headquartered at 1401 21st Street, Suite R, Sacramento, CA 95811, USA.
                </div>
              </div>
              <div className="size- flex justify-start items-start gap-3.5">
                <div className="size- inline-flex flex-col justify-start items-start">
                  <span className="justify-center text-zinc-400 text-xs font-semibold font-['Inter']">
                    EN-GB
                  </span>
                </div>
                <div className="size- inline-flex flex-col justify-center items-center">
                  <span className="text-center justify-center text-yellow-500 text-xs font-semibold font-['Inter']">
                    Back to top ↑
                  </span>
                </div>
              </div>
            </div>

            <div className="self-stretch inline-flex justify-start items-start gap-4 flex-wrap">
              <div className="self-stretch inline-flex flex-col justify-start items-start">
                <span className="justify-center text-zinc-400 text-xs font-normal font-['Inter']">
                  Terms
                </span>
              </div>
              <div className="self-stretch inline-flex flex-col justify-start items-start">
                <span className="justify-center text-zinc-400 text-xs font-normal font-['Inter']">
                  Privacy
                </span>
              </div>
              <div className="self-stretch inline-flex flex-col justify-start items-start">
                <span className="justify-center text-zinc-400 text-xs font-normal font-['Inter']">
                  Cookies
                </span>
              </div>
              <div className="self-stretch inline-flex flex-col justify-start items-start">
                <span className="justify-center text-zinc-400 text-xs font-normal font-['Inter']">
                  Cookie settings
                </span>
              </div>
              <div className="self-stretch inline-flex flex-col justify-start items-start">
                <span className="justify-center text-zinc-400 text-xs font-normal font-['Inter']">
                  Accessibility
                </span>
              </div>
              <div className="self-stretch inline-flex flex-col justify-start items-start">
                <span className="justify-center text-zinc-400 text-xs font-normal font-['Inter']">
                  Regulatory disclosures
                </span>
              </div>
              <div className="self-stretch inline-flex flex-col justify-start items-start">
                <span className="justify-center text-zinc-400 text-xs font-normal font-['Inter']">
                  Community Guidelines
                </span>
              </div>
              <div className="self-stretch inline-flex flex-col justify-start items-start">
                <span className="justify-center text-zinc-400 text-xs font-normal font-['Inter']">
                  Intellectual Property
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};
