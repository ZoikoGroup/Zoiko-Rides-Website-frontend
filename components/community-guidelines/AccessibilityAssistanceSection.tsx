"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

function CheckCircleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8.25 11L10.0833 12.8333L13.75 9.16667" stroke="#2457FF" strokeWidth="1.65" />
      <path d="M11 19.25C15.5563 19.25 19.25 15.5563 19.25 11C19.25 6.44365 15.5563 2.75 11 2.75C6.44365 2.75 2.75 6.44365 2.75 11C2.75 15.5563 6.44365 19.25 11 19.25Z" stroke="#2457FF" strokeWidth="1.65" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3.66797 10.9998C3.66797 9.05492 4.44059 7.18965 5.81585 5.81439C7.19112 4.43912 9.05638 3.6665 11.0013 3.6665C12.9462 3.6665 14.8115 4.43912 16.1868 5.81439C17.562 7.18965 18.3346 9.05492 18.3346 10.9998C18.3346 12.9448 17.562 14.81 16.1868 16.1853C14.8115 17.5606 12.9462 18.3332 11.0013 18.3332C9.05638 18.3332 7.19112 17.5606 5.81585 16.1853C4.44059 14.81 3.66797 12.9448 3.66797 10.9998Z" stroke="#2457FF" strokeWidth="1.65" />
      <path d="M11 7.33333V11L13.75 12.8333" stroke="#2457FF" strokeWidth="1.65" />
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

const points = [
  {
    icon: CheckCircleIcon,
    title: "Approved reporting route",
    description: "Accessibility service concerns go through a dedicated, approved path.",
  },
  {
    icon: ClockIcon,
    title: "Severity-based escalation",
    description: "Escalation follows source-defined severity — not guesswork.",
  },
  {
    icon: ShieldIcon,
    title: "WCAG 2.2 AA",
    description: "This content area is held to the same accessibility bar as the rest of Zoiko.",
  },
];

export default function AccessibilityAssistanceSection() {
  return (
    <section id="accessibility-assistance" className="w-full bg-[#eae8e3] py-16 sm:py-20 lg:bg-white">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-10 px-6 sm:px-10 lg:flex-row lg:gap-[87px] lg:px-[140px]">
        {/* Mobile (Figma 390w frame): photo is not present in this section on mobile */}
        <div className="relative hidden h-[300px] w-full shrink-0 overflow-hidden rounded-2xl sm:h-[360px] lg:block lg:h-[380px] lg:w-[460px] lg:flex-none">
          <Image
            src="/images/community-guidelines/accessibility-assistance-support.jpg"
            alt="An accessibility assistance and support scene"
            fill
            unoptimized
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 460px"
          />
        </div>

        <div className="flex w-full flex-col items-start gap-8">
          <div className="flex flex-col items-start gap-[10px]">
            <span className="font-['Inter'] text-[13px] font-semibold uppercase tracking-[0.78px] text-[#2457ff]">
              Accessibility &amp; Assistance
            </span>
            <h2 className="font-['Space_Grotesk'] text-[26px] font-bold leading-[40.3px] tracking-[-0.26px] text-[#12131c] sm:text-4xl md:text-[40px] md:leading-[46px] md:tracking-[-0.36px]">
              A first-class part of the guidelines, not a footnote
            </h2>
            <p className="pt-1 font-['Inter'] text-base leading-relaxed text-[#5a5c6b]">
              Accessibility and disability-related needs are treated as
              sensitive personal data — never a reason to demand a diagnosis
              you don&apos;t need to share.
            </p>
          </div>

          <div className="flex w-full flex-col items-start gap-4">
            {points.map((point) => {
              const Icon = point.icon;
              return (
                <div key={point.title} className="flex w-full items-start gap-3.5">
                  <div className="shrink-0 pt-0.5">
                    <Icon />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-['Space_Grotesk'] text-[15px] font-bold text-[#12131c]">
                      {point.title}
                    </h3>
                    <p className="font-['Inter'] text-sm text-[#5a5c6b]">
                      {point.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
