"use client";

import { useState } from "react";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function CookieSettingsManageablePurposesSection() {
  const [toggleState, setToggleState] = useState(false);
  const [showTechDetails, setShowTechDetails] = useState(false);

  return (
    <section className="w-full bg-white border-b border-stone-200 py-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="w-full max-w-[1160px] flex flex-col justify-start items-start gap-7">
          <ScrollReveal>
            <div className="w-full max-w-[760px] flex flex-col justify-start items-start gap-3">
              <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
                Manageable purposes
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-tight sm:leading-10">
                Optional purposes you can control
              </h2>
              <p className="text-sm font-normal leading-6 text-gray-600 font-['Inter'] max-w-3xl">
                Only approved, currently manageable purposes appear here — we never invent a category to fill this space.
              </p>
            </div>
          </ScrollReveal>

          {/* Empty State Box */}
          <ScrollReveal delay={0.06} className="w-full max-w-[640px]">
            <div className="rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-200 px-6 pt-10 pb-11 flex flex-col items-center text-center gap-2">
              <div className="flex size-7 items-center justify-center text-gray-500">
                <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </div>
              <h3 className="pt-1.5 text-base font-bold text-zinc-900 font-['Inter'] leading-6">
                No manageable purposes published yet for this scope
              </h3>
              <p className="text-xs font-normal text-gray-500 font-['Inter'] leading-5 max-w-[420px]">
                Once the approved purpose taxonomy is live, each manageable purpose will appear here as its own control, matching the labels used in Cookies.
              </p>
            </div>
          </ScrollReveal>

          {/* Warning Pill Banner */}
          <ScrollReveal delay={0.1}>
            <div className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3.5 py-1.5">
              <svg className="size-3.5 text-yellow-800 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <span className="text-xs font-semibold text-yellow-800 font-['Inter'] leading-4">
                Illustrative control pattern — not a real purpose
              </span>
            </div>
          </ScrollReveal>

          {/* Example Purpose Card */}
          <ScrollReveal delay={0.14} className="w-full max-w-[720px]">
            <div className="rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-200 bg-white p-6 shadow-sm flex flex-col gap-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 flex flex-col gap-1.5">
                  <h4 className="text-base font-bold text-zinc-900 font-['Inter'] leading-6">
                    Example optional purpose
                  </h4>
                  <p className="text-xs font-normal text-gray-600 font-['Inter'] leading-5">
                    A plain-language description of what this purpose does would appear here, sourced from the approved taxonomy.
                  </p>
                  <div className="text-xs font-normal text-gray-500 font-['Inter'] leading-5 pt-1">
                    {toggleState ? "On" : "Off"}
                  </div>
                </div>

                {/* Interactive Toggle Switch */}
                <button
                  type="button"
                  onClick={() => setToggleState(!toggleState)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full p-[3px] transition-colors duration-200 ease-in-out focus:outline-none ${
                    toggleState ? "bg-blue-600" : "bg-stone-200"
                  }`}
                  aria-pressed={toggleState}
                >
                  <span
                    className={`pointer-events-none inline-block size-4.5 rounded-full bg-white shadow-[0px_1px_2px_0px_rgba(0,0,0,0.15)] transition duration-200 ease-in-out ${
                      toggleState ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              {/* View Technology Details Link */}
              <div className="pt-2 border-t border-stone-100 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => setShowTechDetails(!showTechDetails)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-800 hover:text-blue-600 transition-colors font-['Inter'] leading-5 cursor-pointer text-left"
                >
                  <svg className={`size-3 transition-transform ${showTechDetails ? "rotate-90" : ""}`} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 2l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  View technology details
                </button>

                {showTechDetails && (
                  <div className="rounded-xl bg-stone-50 p-3 text-xs text-stone-600 font-['Inter'] border border-stone-200">
                    Technology disclosures and lifecycle rules for this category are retrieved directly from the live Cookies registry. See <Link href="/cookies" className="text-blue-600 hover:underline">Cookies policy</Link>.
                  </div>
                )}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
