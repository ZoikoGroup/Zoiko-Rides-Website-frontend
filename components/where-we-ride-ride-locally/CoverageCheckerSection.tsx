"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function CoverageCheckerSection() {
  return (
    <section id="coverage-checker" className="order-2 w-full bg-[#f3f4f6] py-16 lg:bg-white lg:py-[84px]">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-center px-6 sm:px-10 lg:px-[140px]">
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex w-full max-w-[971px] flex-col items-center gap-8 py-6"
        >
          <div className="flex flex-col items-start gap-2 text-left lg:items-center lg:text-center">
            <h2 className="font-['Space_Grotesk'] text-[28px] font-bold leading-[38px] text-[#1f2937] lg:text-[40px] lg:leading-[64px]">
              Check your journey
            </h2>
            <p className="max-w-[560px] font-['Inter'] text-base leading-[24px] text-[#6b7280] lg:text-[17px] lg:leading-[27.2px]">
              Enter your pickup and destination to see if this journey is
              within our published service area.
            </p>
          </div>

          <div className="flex w-full flex-col items-center gap-8 rounded-2xl bg-white px-6 py-9 lg:w-[840px] lg:bg-[#fbfcff] lg:px-8">
            <div className="flex w-full flex-col gap-6 lg:w-[777px]">
              <div className="flex w-full flex-col gap-[7px]">
                <label htmlFor="pickup-location" className="font-['Space_Grotesk'] text-[15.2px] font-semibold text-[#111827]">
                  Pickup location <span className="text-[#dc2626]">*</span>
                </label>
                <input
                  id="pickup-location"
                  type="text"
                  placeholder="Street, city, or place name"
                  className="w-full rounded-lg border border-[#e5e7eb] bg-white px-6 py-4 font-['Inter'] text-base text-[#111827] placeholder:text-[#6b7280] focus:border-[#2563eb] focus:outline-none"
                />
                <p className="font-['Inter'] text-sm leading-[22.4px] text-[#6b7280]">
                  Where you&apos;ll be picked up
                </p>
              </div>

              <div className="flex w-full flex-col gap-[7px]">
                <label htmlFor="destination" className="font-['Space_Grotesk'] text-[15.2px] font-semibold text-[#111827]">
                  Destination <span className="text-[#dc2626]">*</span>
                </label>
                <input
                  id="destination"
                  type="text"
                  placeholder="Street, city, or place name"
                  className="w-full rounded-lg border border-[#e5e7eb] bg-white px-6 py-4 font-['Inter'] text-base text-[#111827] placeholder:text-[#6b7280] focus:border-[#2563eb] focus:outline-none"
                />
                <p className="font-['Inter'] text-sm leading-[22.4px] text-[#6b7280]">
                  Where you&apos;re going
                </p>
              </div>
            </div>

            <div className="flex w-full flex-col items-stretch gap-4 lg:w-[923px] lg:flex-row lg:justify-center">
              <button
                type="button"
                className="flex items-center justify-center gap-4 rounded-lg border border-[#2563eb] bg-white p-4 font-['Inter'] text-[15.2px] font-normal text-[#2563eb] transition-colors hover:bg-[#2563eb]/5 lg:w-[380px]"
              >
                <Image
                  src="/images/where-we-ride-ride-locally/location-pin-mobile-icon.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="lg:hidden"
                />
                <Image
                  src="/images/where-we-ride-ride-locally/location-pin-icon.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="hidden lg:block"
                />
                Use my location
              </button>
              <button
                type="submit"
                className="flex min-h-[52px] items-center justify-center rounded-lg bg-[#2563eb] px-12 py-6 font-['Space_Grotesk'] text-base font-semibold text-white transition-colors hover:bg-[#1d4ed8] lg:w-[382px]"
              >
                Check journey coverage
              </button>
            </div>
          </div>
        </form>
      </ScrollReveal>
    </section>
  );
}
