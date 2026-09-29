import React from "react";
import { Clock, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function SignedInBuffer() {
  return (
    <div
    id = "trip-help"
     className="w-full bg-[#F5F4F1] py-16 px-4 md:px-8 flex justify-center font-sans">
      <div className="w-full max-w-6xl flex flex-col items-start">
        {/* Header Section */}
        <div className="mb-10 text-left">
          <span className="text-xs font-semibold tracking-widest text-neutral-500 uppercase mb-3 block font-['Space_Grotesk']">
            GET HELP WITH A TRIP
          </span>
          <h1 className="text-[40px] font-bold tracking-tight text-neutral-900 mb-2 leading-tight font-['Space_Grotesk']">
            Signed in, we can show you more
          </h1>
          <p className="text-sm md:text-base text-neutral-600">
            Trip-specific help needs sign-in — this shows only your own
            authorized trips, nothing more.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {/* Left Card: Not signed in */}
          <div className="bg-white rounded-2xl p-8 border border-neutral-200/80 shadow-sm flex flex-col justify-between">
            <div className="space-y-3 mb-8">
              <h3 className="text-lg font-bold text-neutral-900">
                Not signed in
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Sign in to see your recent trips and get help with a specific
                one — you can still browse general topics without an
                account.
              </p>
            </div>
            <div>
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-6 py-3 rounded-full transition-colors shadow-sm">
                Sign in
              </button>
            </div>
          </div>

          {/* Right Card: Example after signing in */}
          <div className="bg-white rounded-2xl p-8 border border-neutral-200/80 shadow-sm flex flex-col justify-between">
            <div className="space-y-4 mb-6">
              <h3 className="text-lg font-bold text-neutral-900">
                Example: after signing in
              </h3>

              {/* Inner Trip Item Box */}
              <div className="bg-white border border-neutral-200/60 rounded-xl p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-neutral-900">
                      Riverside Mall &rarr; Downtown Transit Center
                    </h4>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      Example trip &middot; Yesterday, 6:42 PM
                    </p>
                  </div>
                </div>
                <a
                  href="/rider-support"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 flex-shrink-0"
                >
                  Get help
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div>
              <span className="text-[11px] font-bold tracking-wider text-neutral-400 uppercase">
                SHOWN ONLY WITH YOUR OWN AUTHORIZED TRIPS
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
