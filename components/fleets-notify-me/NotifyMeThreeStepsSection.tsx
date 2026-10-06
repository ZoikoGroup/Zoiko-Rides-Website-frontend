import React from "react";

export const NotifyMeThreeStepsSection = () => {
  return (
    <React.Fragment>
      {/* SECTION 4: THREE STEPS */}
      <section className="w-full px-4 md:px-10 lg:px-24 py-20 bg-white flex justify-center">
        <div className="w-full max-w-7xl flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="w-full lg:w-1/2 h-[340px] md:h-[400px] rounded-3xl overflow-hidden shadow-xs">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="w-full h-full object-cover"
              src="/fleets-notify-me/Person reading a message on their phone.png"
              alt="Passenger working in car"
            />
          </div>

          <div className="w-full lg:w-1/2 flex flex-col gap-6">
            <h2 className="text-[#12131C] text-3xl md:text-4xl font-bold font-['Space_Grotesk'] leading-tight">
              Three steps, then you wait for
              <br />
              good news
            </h2>

            <div className="flex flex-col divide-y divide-[#E5E7EB] mt-2">
              <div className="py-5 flex items-start gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-[#F3F4F6] text-[#2457FF] text-base font-bold font-['Space_Grotesk']">
                  1
                </span>
                <div>
                  <h3 className="text-[#12131C] text-base md:text-lg font-bold font-['Space_Grotesk']">
                    Choose your market and updates
                  </h3>
                  <p className="text-gray-500 text-sm font-normal font-['Inter'] mt-1">
                    Pick where you operate and what you want to hear about.
                  </p>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-[#F3F4F6] text-[#2457FF] text-base font-bold font-['Space_Grotesk']">
                  2
                </span>
                <div>
                  <h3 className="text-[#12131C] text-base md:text-lg font-bold font-['Space_Grotesk']">
                    Confirm your email
                  </h3>
                  <p className="text-gray-500 text-sm font-normal font-['Inter'] mt-1">
                    Click the link we send so we know the address is yours.
                  </p>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-[#F3F4F6] text-[#2457FF] text-base font-bold font-['Space_Grotesk']">
                  3
                </span>
                <div>
                  <h3 className="text-[#12131C] text-base md:text-lg font-bold font-['Space_Grotesk']">
                    Hear back only if something opens
                  </h3>
                  <p className="text-gray-500 text-sm font-normal font-['Inter'] mt-1">
                    One email, with a link to the right next step at that time.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </React.Fragment>
  );
};
