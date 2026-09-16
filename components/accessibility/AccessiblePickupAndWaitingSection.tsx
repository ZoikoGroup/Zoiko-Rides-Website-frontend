"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

function PinIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M10.9987 19.25C7.33203 15.5833 4.58203 12.375 4.58203 9.16667C4.58203 7.46486 5.25807 5.83276 6.46143 4.6294C7.66479 3.42604 9.29689 2.75 10.9987 2.75C12.7005 2.75 14.3326 3.42604 15.536 4.6294C16.7393 5.83276 17.4154 7.46486 17.4154 9.16667C17.4154 12.375 14.6654 15.5833 10.9987 19.25Z"
        stroke="#2457FF"
        strokeWidth="1.65"
      />
      <path
        d="M11.0008 11.3668C12.2158 11.3668 13.2008 10.3818 13.2008 9.1668C13.2008 7.95177 12.2158 6.9668 11.0008 6.9668C9.78575 6.9668 8.80078 7.95177 8.80078 9.1668C8.80078 10.3818 9.78575 11.3668 11.0008 11.3668Z"
        stroke="#2457FF"
        strokeWidth="1.65"
      />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M3.66797 10.9998C3.66797 9.05492 4.44059 7.18965 5.81585 5.81439C7.19112 4.43912 9.05638 3.6665 11.0013 3.6665C12.9462 3.6665 14.8115 4.43912 16.1868 5.81439C17.562 7.18965 18.3346 9.05492 18.3346 10.9998C18.3346 12.9448 17.562 14.81 16.1868 16.1853C14.8115 17.5606 12.9462 18.3332 11.0013 18.3332C9.05638 18.3332 7.19112 17.5606 5.81585 16.1853C4.44059 14.81 3.66797 12.9448 3.66797 10.9998Z"
        stroke="#2457FF"
        strokeWidth="1.65"
      />
      <path d="M11 7.33333V11L13.75 12.8333" stroke="#2457FF" strokeWidth="1.65" />
    </svg>
  );
}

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

interface PickupPoint {
  icon: typeof PinIcon;
  title: string;
  description: string;
}

const pickupPoints: PickupPoint[] = [
  {
    icon: PinIcon,
    title: "Multiple cues, not one channel",
    description: "Pickup and status information is never map-only, color-only, or audio-only.",
  },
  {
    icon: ClockIcon,
    title: "Accessible timers",
    description:
      "Extra time at pickup, where a market supports it, with a timer that's readable and screen-reader friendly.",
  },
  {
    icon: CheckCircleIcon,
    title: "Handoff and recovery",
    description:
      "Driver handoff is clear, and reassignment recovers cleanly if it's needed — without losing your requirement.",
  },
];

export default function AccessiblePickupAndWaitingSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-12 px-6 sm:px-10 lg:flex-row lg:gap-14 lg:px-[140px]">
        {/* Left Image */}
        <div className="relative h-[320px] w-full shrink-0 overflow-hidden rounded-[20px] sm:h-[420px] lg:flex-1">
          <Image
            src="/images/accessibility/driver-waving-beside-vehicle.jpg"
            alt="A Zoiko Rides driver standing beside the vehicle, waving to greet the rider"
            fill
            className="object-cover"
            unoptimized
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        {/* Right Content */}
        <div className="flex flex-1 flex-col items-start gap-[10px]">
          <span className="font-['Inter'] text-[13px] font-semibold uppercase tracking-[0.78px] text-[#2457ff]">
            Accessible Pickup &amp; Waiting
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-[-0.34px] text-[#12131c] sm:text-4xl md:text-[40px] md:leading-[42px]">
            Instructions and status you don&apos;t have to guess at
          </h2>

          <div className="flex w-full flex-col items-start gap-4 pt-3">
            {pickupPoints.map((point) => {
              const Icon = point.icon;
              return (
                <div key={point.title} className="flex w-full items-start gap-3.5">
                  <div className="shrink-0 pt-0.5">
                    <Icon />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-['Inter'] text-[18px] font-semibold text-[#12131c]">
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
      </ScrollReveal>
    </section>
  );
}
