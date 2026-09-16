"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

function CheckCircleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8.25 11.0003L10.0833 12.8337L13.75 9.16699" stroke="#2457FF" strokeWidth="1.65" />
      <path
        d="M11 19.25C15.5563 19.25 19.25 15.5563 19.25 11C19.25 6.44365 15.5563 2.75 11 2.75C6.44365 2.75 2.75 6.44365 2.75 11C2.75 15.5563 6.44365 19.25 11 19.25Z"
        stroke="#2457FF"
        strokeWidth="1.65"
      />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M15.582 10.083H6.41536C5.40284 10.083 4.58203 10.9038 4.58203 11.9163V16.4997C4.58203 17.5122 5.40284 18.333 6.41536 18.333H15.582C16.5946 18.333 17.4154 17.5122 17.4154 16.4997V11.9163C17.4154 10.9038 16.5946 10.083 15.582 10.083Z"
        stroke="#2457FF"
        strokeWidth="1.65"
      />
      <path
        d="M7.33203 10.0837V7.33366C7.33203 6.3612 7.71834 5.42857 8.40597 4.74093C9.09361 4.0533 10.0262 3.66699 10.9987 3.66699C11.9712 3.66699 12.9038 4.0533 13.5914 4.74093C14.2791 5.42857 14.6654 6.3612 14.6654 7.33366V10.0837"
        stroke="#2457FF"
        strokeWidth="1.65"
      />
    </svg>
  );
}

const disclosurePoints = [
  {
    icon: CheckCircleIcon,
    title: "Functional, not diagnostic",
    description:
      "What's shared describes what's needed for the ride — never a diagnosis or unrelated history.",
  },
  {
    icon: LockIcon,
    title: "Kept out of marketing analytics",
    description: "Accessibility information stays inside the purpose it was collected for.",
  },
];

export default function PrivacyAndMinimumDisclosureSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-10 px-6 sm:px-10 lg:flex-row lg:gap-14 lg:px-[140px]">
        {/* Left Content */}
        <div className="flex flex-1 flex-col items-start gap-5">
          <span className="font-['Inter'] text-[13px] font-semibold uppercase tracking-[0.78px] text-[#2457ff]">
            Privacy &amp; Minimum Disclosure
          </span>

          <div className="flex flex-col items-start gap-[13px]">
            <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-[-0.34px] text-[#12131c] sm:text-4xl md:text-[40px] md:leading-[42px]">
              Drivers see what fulfills the ride — nothing more
            </h2>
            <p className="font-['Inter'] text-base leading-[24.8px] text-[#5a5c6b]">
              Accessibility and disability-related needs are sensitive personal data.
              Disclosure is purpose-scoped: a driver receives only the functional
              information required to fulfill your ride.
            </p>
          </div>

          <div className="flex w-full flex-col items-start gap-5 pt-3">
            {disclosurePoints.map((point) => {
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
                    <p className="font-['Inter'] text-sm leading-[21.7px] text-[#5a5c6b]">
                      {point.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Image */}
        <div className="relative h-[320px] w-full shrink-0 overflow-hidden rounded-[20px] sm:h-[400px] lg:flex-1">
          <Image
            src="/images/accessibility/driver-and-rider-reviewing-ride-details.jpg"
            alt="A driver and rider inside a vehicle reviewing ride details on a phone"
            fill
            className="object-cover"
            unoptimized
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </ScrollReveal>
    </section>
  );
}
