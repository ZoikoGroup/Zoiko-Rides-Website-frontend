"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

function TextBasedIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3.66797 3.6665H18.3346V18.3332H3.66797V3.6665Z" stroke="#2457FF" strokeWidth="1.65" />
      <path d="M7.33203 8.25H14.6654M7.33203 11.9167H11.9154" stroke="#2457FF" strokeWidth="1.65" />
    </svg>
  );
}

function VisualIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M11 13.75C12.5188 13.75 13.75 12.5188 13.75 11C13.75 9.48122 12.5188 8.25 11 8.25C9.48122 8.25 8.25 9.48122 8.25 11C8.25 12.5188 9.48122 13.75 11 13.75Z"
        stroke="#2457FF"
        strokeWidth="1.65"
      />
      <path
        d="M1.83203 11.0002C1.83203 11.0002 5.4987 4.5835 10.9987 4.5835C16.4987 4.5835 20.1654 11.0002 20.1654 11.0002C20.1654 11.0002 16.4987 17.4168 10.9987 17.4168C5.4987 17.4168 1.83203 11.0002 1.83203 11.0002Z"
        stroke="#2457FF"
        strokeWidth="1.65"
      />
    </svg>
  );
}

function AuditoryIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2.75 11H6.41667L8.25 5.5L11.9167 16.5L13.75 11H19.25" stroke="#2457FF" strokeWidth="1.65" />
    </svg>
  );
}

function DirectContactIcon() {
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

const preferenceFormats = [
  {
    icon: TextBasedIcon,
    title: "Text-based",
    description: "Written updates and instructions you can read at your own pace.",
  },
  {
    icon: VisualIcon,
    title: "Visual",
    description: "High-contrast, non-color-dependent status and pickup cues.",
  },
  {
    icon: AuditoryIcon,
    title: "Auditory",
    description: "Spoken or audible cues alongside — never instead of — a visible one.",
  },
  {
    icon: DirectContactIcon,
    title: "Direct contact",
    description: "A support conversation, where that's what a situation needs.",
  },
];

export default function CommunicationPreferencesSection() {
  return (
    <section className="w-full bg-[#f6f7fb] py-16 sm:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-12 px-6 sm:px-10 lg:px-[140px]">
        {/* Header */}
        <div className="flex max-w-[720px] flex-col items-start gap-3">
          <span className="font-['Inter'] text-[13px] font-semibold uppercase tracking-[0.78px] text-[#2457ff]">
            Communication Preferences
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-[-0.4px] text-[#12131c] sm:text-4xl md:text-[40px] md:leading-[46px]">
            How you&apos;d like to be reached
          </h2>
          <p className="font-['Inter'] text-base leading-relaxed text-[#5a5c6b] sm:text-[16.5px] sm:leading-[25.58px]">
            Set an intent, not a specific vendor or channel — support reaches
            you using an available format that matches it.
          </p>
        </div>

        {/* Cards */}
        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {preferenceFormats.map((format) => {
            const Icon = format.icon;
            return (
              <div
                key={format.title}
                className="flex flex-col items-start gap-[7px] rounded-[18px] border border-[#e4e2dc] bg-white p-7"
              >
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#eef0fd]">
                  <Icon />
                </div>
                <h3 className="pt-2 font-['Space_Grotesk'] text-[17px] font-bold tracking-[-0.17px] text-[#12131c]">
                  {format.title}
                </h3>
                <p className="font-['Inter'] text-[14.5px] leading-[22.48px] text-[#5a5c6b]">
                  {format.description}
                </p>
              </div>
            );
          })}
        </div>
      </ScrollReveal>
    </section>
  );
}
