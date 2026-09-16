"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

function CheckCircleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8.25 11L10.0833 12.8333L13.75 9.16667" stroke="#2457FF" strokeWidth="1.65" />
      <path
        d="M11 19.25C15.5563 19.25 19.25 15.5563 19.25 11C19.25 6.44365 15.5563 2.75 11 2.75C6.44365 2.75 2.75 6.44365 2.75 11C2.75 15.5563 6.44365 19.25 11 19.25Z"
        stroke="#2457FF"
        strokeWidth="1.65"
      />
    </svg>
  );
}

function DocumentIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3.66797 3.6665H18.3346V18.3332H3.66797V3.6665Z" stroke="#2457FF" strokeWidth="1.65" />
      <path d="M7.33203 8.25H14.6654M7.33203 11.9167H11.9154" stroke="#2457FF" strokeWidth="1.65" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M11.0013 2.75L18.3346 6.41667V11C18.3346 15.5833 15.218 18.7 11.0013 19.25C6.78464 18.7 3.66797 15.5833 3.66797 11V6.41667L11.0013 2.75Z"
        stroke="#2457FF"
        strokeWidth="1.65"
      />
    </svg>
  );
}

const needs = [
  {
    icon: CheckCircleIcon,
    title: "Use my saved accessibility preferences",
    description: "Applied automatically to matching, unless you change it for this ride.",
  },
  {
    icon: DocumentIcon,
    title: "Change for this ride",
    description: "A one-time adjustment that doesn't touch your saved profile.",
  },
  {
    icon: ShieldIcon,
    title: "Save for future rides",
    description: "Turn a one-time change into your new default whenever you choose to.",
  },
];

const preferences = [
  { title: "Wheelchair-accessible vehicle", note: "Saved preference", enabled: true },
  { title: "Extra time at pickup", note: "Where supported in this market", enabled: true },
  { title: "Service animal accompanying", note: "Applies every ride, by default", enabled: true },
  { title: "Front-seat loading space", note: "Only for this ride", enabled: false },
];

export default function YourNeedsPersistentVsPerBookingSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-10 px-6 sm:px-10 lg:flex-row lg:gap-8 lg:px-[140px]">
        {/* Left Content */}
        <div className="flex flex-1 flex-col items-start gap-[10px]">
          <span className="font-['Inter'] text-[13px] font-semibold uppercase tracking-[0.78px] text-[#2457ff]">
            Your Needs
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-[-0.36px] text-[#12131c] sm:text-4xl md:text-[40px] md:leading-[42px]">
            Saved once, or set for a single ride
          </h2>
          <p className="font-['Inter'] text-base leading-relaxed text-[#5a5c6b]">
            Save accessibility preferences to your profile so they apply
            automatically, or set requirements for just one trip — a saved
            preference never quietly overrides what you choose for
            today&apos;s ride.
          </p>

          <div className="flex w-full flex-col items-start gap-4 pt-3">
            {needs.map((need) => {
              const Icon = need.icon;
              return (
                <div key={need.title} className="flex w-full items-start gap-3.5">
                  <div className="shrink-0 pt-0.5">
                    <Icon />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-['Inter'] text-base font-semibold text-[#12131c]">
                      {need.title}
                    </h3>
                    <p className="font-['Inter'] text-sm text-[#5a5c6b]">
                      {need.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Preferences Card */}
        <div className="w-full flex-1 rounded-[18px] border border-[#e4e2dc] bg-[#fbfbff] px-6 py-[26px]">
          {preferences.map((pref) => (
            <div
              key={pref.title}
              className="flex w-full items-center justify-between border-b border-[#e4e2dc] py-4 last:border-b-0"
            >
              <div className="flex flex-col gap-0.5">
                <span className="font-['Inter'] text-[15px] font-semibold text-[#12131c]">
                  {pref.title}
                </span>
                <span className="font-['Inter'] text-[13px] text-[#5a5c6b]">
                  {pref.note}
                </span>
              </div>
              <div
                className={`flex h-[26px] w-11 shrink-0 items-center rounded-full p-[3px] ${
                  pref.enabled ? "bg-[#2457ff] justify-end" : "bg-[#e4e2dc] justify-start"
                }`}
              >
                <span className="size-5 rounded-full bg-white" />
              </div>
            </div>
          ))}

          <div className="flex flex-wrap items-center gap-2.5 pt-[18px]">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-full border border-[#e4e2dc] bg-white px-[18px] py-2.5 font-['Inter'] text-[13.5px] font-semibold text-[#12131c] transition-colors hover:bg-slate-50"
            >
              Change for this ride
            </button>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-full bg-[#2457ff] px-[18px] py-2.5 font-['Inter'] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#1d47d6]"
            >
              Save for future rides
            </button>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
