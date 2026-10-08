export default function BookingLifecycleFlowSection() {
  return (
    <section className="w-full bg-[#EAE7E1] py-16 lg:py-24 border-b border-stone-300/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#0B1528] font-['Space_Grotesk'] leading-[1.15]">
            From booking request to a booked<br className="hidden sm:inline" /> ride
          </h2>
          <p className="mt-3 text-base text-slate-700 font-['Inter'] leading-relaxed">
            Every business ride request is checked against your organization’s current
            rules. There are four possible outcomes.
          </p>
        </div>

        {/* Diagram Flow Container */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-3 xl:gap-5">
          {/* Column 1: Step 1 & Step 2 */}
          <div className="w-full lg:w-[310px] xl:w-[330px] flex flex-col items-center shrink-0">
            {/* Step 1: Booking request */}
            <div className="w-full bg-white rounded-2xl p-5 border border-stone-200 shadow-sm flex flex-col justify-start">
              <div className="w-7 h-7 rounded-xl bg-[#EFF6FF] text-[#2563EB] text-sm font-semibold flex items-center justify-center font-['Space_Grotesk'] mb-3">
                1
              </div>
              <h3 className="text-lg font-bold font-['Space_Grotesk'] text-[#0B1528] leading-tight">
                Booking request
              </h3>
              <p className="text-sm text-slate-600 font-['Inter'] leading-snug mt-1.5">
                A traveler, admin or delegate asks for a ride
              </p>
            </div>

            {/* Downward Arrow */}
            <div className="h-9 flex items-center justify-center text-slate-400">
              <svg
                width="16"
                height="32"
                viewBox="0 0 16 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M8 0V26M8 26L3 20M8 26L13 20"
                  stroke="#94A3B8"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Step 2: Policy check */}
            <div className="w-full bg-white rounded-2xl p-5 border border-stone-200 shadow-sm flex flex-col justify-start">
              <div className="w-7 h-7 rounded-xl bg-[#EFF6FF] text-[#2563EB] text-sm font-semibold flex items-center justify-center font-['Space_Grotesk'] mb-3">
                2
              </div>
              <h3 className="text-lg font-bold font-['Space_Grotesk'] text-[#0B1528] leading-tight">
                Policy check
              </h3>
              <p className="text-sm text-slate-600 font-['Inter'] leading-snug mt-1.5">
                Current rules are applied by the policy system
              </p>
            </div>
          </div>

          {/* Horizontal Connector 1 (Desktop) */}
          <div className="hidden lg:flex items-center justify-center px-1 text-slate-400 shrink-0">
            <svg
              width="36"
              height="16"
              viewBox="0 0 36 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0 8H30M30 8L22 3M30 8L22 13"
                stroke="#94A3B8"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Mobile Downward Arrow */}
          <div className="flex lg:hidden items-center justify-center text-slate-400">
            <svg
              width="16"
              height="28"
              viewBox="0 0 16 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8 0V22M8 22L3 16M8 22L13 16"
                stroke="#94A3B8"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Column 2: 4 Branching Outcomes */}
          <div className="w-full lg:w-[330px] xl:w-[350px] flex flex-col gap-2.5 shrink-0">
            {/* Outcome 1: Within policy */}
            <div className="pl-5 pr-4 py-3.5 bg-[#E6F4EA] rounded-2xl border-l-[5px] border-[#0B6E58] shadow-sm flex flex-col justify-start">
              <div className="text-base font-bold font-['Inter'] text-[#0B1528] leading-tight">
                Within policy
              </div>
              <div className="text-xs text-slate-600 font-['Inter'] leading-snug mt-1">
                Goes straight to booking
              </div>
            </div>

            {/* Outcome 2: Needs approval */}
            <div className="pl-5 pr-4 py-3.5 bg-[#FFF3E8] rounded-2xl border-l-[5px] border-[#F97316] shadow-sm flex flex-col justify-start">
              <div className="text-base font-bold font-['Inter'] text-[#0B1528] leading-tight">
                Needs approval
              </div>
              <div className="text-xs text-slate-600 font-['Inter'] leading-snug mt-1">
                An authorized approver reviews it in the product
              </div>
            </div>

            {/* Outcome 3: Blocked */}
            <div className="pl-5 pr-4 py-3.5 bg-[#FDE8E8] rounded-2xl border-l-[5px] border-[#EF4444] shadow-sm flex flex-col justify-start">
              <div className="text-base font-bold font-['Inter'] text-[#0B1528] leading-tight">
                Blocked
              </div>
              <div className="text-xs text-slate-600 font-['Inter'] leading-snug mt-1">
                The reason is shown. The ride can’t be booked as requested
              </div>
            </div>

            {/* Outcome 4: Exception review */}
            <div className="pl-5 pr-4 py-3.5 bg-[#EEF2FF] rounded-2xl border-l-[5px] border-[#2563EB] shadow-sm flex flex-col justify-start">
              <div className="text-base font-bold font-['Inter'] text-[#0B1528] leading-tight">
                Exception review
              </div>
              <div className="text-xs text-slate-600 font-['Inter'] leading-snug mt-1">
                Where your organization offers one
              </div>
            </div>
          </div>

          {/* Horizontal Connector 2 (Desktop) */}
          <div className="hidden lg:flex items-center justify-center px-1 text-slate-400 shrink-0">
            <svg
              width="36"
              height="16"
              viewBox="0 0 36 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0 8H30M30 8L22 3M30 8L22 13"
                stroke="#94A3B8"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Mobile Downward Arrow */}
          <div className="flex lg:hidden items-center justify-center text-slate-400">
            <svg
              width="16"
              height="28"
              viewBox="0 0 16 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8 0V22M8 22L3 16M8 22L13 16"
                stroke="#94A3B8"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Column 3: Step 5 & Step 6 */}
          <div className="w-full lg:w-[310px] xl:w-[330px] flex flex-col items-center shrink-0">
            {/* Step 5: Ride booked */}
            <div className="w-full bg-white rounded-2xl p-5 border border-[#0B6E58] shadow-sm flex flex-col justify-start">
              <div className="w-7 h-7 rounded-xl bg-[#0B6E58] text-white text-sm font-semibold flex items-center justify-center font-['Space_Grotesk'] mb-3">
                5
              </div>
              <h3 className="text-lg font-bold font-['Space_Grotesk'] text-[#0B1528] leading-tight">
                Ride booked
              </h3>
              <p className="text-sm text-slate-600 font-['Inter'] leading-snug mt-1.5">
                Only when every rule and approval is satisfied
              </p>
            </div>

            {/* Downward Arrow */}
            <div className="h-9 flex items-center justify-center text-slate-400">
              <svg
                width="16"
                height="32"
                viewBox="0 0 16 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M8 0V26M8 26L3 20M8 26L13 20"
                  stroke="#94A3B8"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Step 6: Record kept */}
            <div className="w-full bg-[#0B1528] rounded-2xl p-5 border border-[#0B1528] shadow-md flex flex-col justify-start">
              <div className="w-7 h-7 rounded-xl bg-[#1E293B] text-blue-300 text-sm font-semibold flex items-center justify-center font-['Space_Grotesk'] mb-3">
                6
              </div>
              <h3 className="text-lg font-bold font-['Space_Grotesk'] text-white leading-tight">
                Record kept
              </h3>
              <p className="text-sm text-slate-400 font-['Inter'] leading-snug mt-1.5">
                Reason, policy version and actions stay traceable
              </p>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-12 text-sm text-slate-700 font-['Inter'] leading-relaxed">
          Only requests that are within policy, or approved, continue to booking. Blocked requests
          stop, and exception reviews follow your organization’s process.
        </div>
      </div>
    </section>
  );
}
