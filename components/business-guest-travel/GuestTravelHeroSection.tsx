"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function GuestTravelHeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0A1128] py-16 sm:py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center gap-16 px-6 sm:px-10 lg:px-16">
        {/* Top Hero: Split Content Left, Image Right */}
        <div className="flex w-full flex-col items-start justify-between gap-12 lg:flex-row lg:items-center lg:gap-14">
          <div className="flex flex-1 flex-col items-start gap-4 max-w-[626px]">
            {/* Eyebrow */}
            <div className="w-full flex flex-col justify-start items-start">
              <span className="font-['Space_Grotesk'] text-xs font-semibold tracking-wider text-[#60A5FA] uppercase">
                BUSINESS · GUEST TRAVEL
              </span>
            </div>

            {/* Title */}
            <h1 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-white sm:text-4xl md:text-[46px] md:leading-[1.18]">
              Arrange rides for guests without requiring them to install the app
            </h1>

            {/* Orange Accent Bar */}
            <div className="h-1 w-24 rounded-full bg-[#F97316]" />

            {/* Description */}
            <p className="font-sans text-base font-normal leading-relaxed text-[#94A3B8] sm:text-lg">
              An authorized business user arranges the trip; the guest travels through a policy-governed, organization-arranged booking — subject to your approved market, contract and policy configuration.
            </p>

            {/* Action Buttons */}
            <div className="mt-2 flex flex-wrap items-center gap-3.5">
              <Link
                href="#journey"
                className="inline-flex items-center justify-center rounded-full bg-[#2563EB] px-6 py-3.5 font-sans text-base font-semibold text-white shadow-lg shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0"
              >
                See how Guest travel works
              </Link>
              <Link
                href="/business-talk-to-sales"
                className="inline-flex items-center justify-center rounded-full border border-white/50 px-6 py-3.5 font-sans text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 active:translate-y-0"
              >
                Talk to sales
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-[320px] w-full max-w-[432px] flex-shrink-0 overflow-hidden rounded-[20px] shadow-2xl sm:h-[345px]">
            <Image
              src="/images/business-guest-travel/Rectangle 16.png"
              alt="Passenger entering a business arranged ride"
              fill
              className="object-cover rounded-[20px]"
              priority
              sizes="(max-width: 1024px) 100vw, 432px"
            />
          </div>
        </div>

        {/* Bottom 3 Mockup Shell Cards */}
        <div className="grid w-full max-w-[1160px] grid-cols-1 gap-6 md:grid-cols-3">
          {/* Card 1: Arranger Booking Shell */}
          <div className="flex flex-col justify-start rounded-[20px] border border-[#222E48] bg-[#11192C] p-5 shadow-lg">
            <span className="font-['Space_Grotesk'] text-xs font-bold uppercase tracking-tight text-[#7C98B6]">
              ARRANGER BOOKING SHELL
            </span>

            <div className="mt-4 flex flex-col gap-2">
              <div className="flex flex-col gap-[3px] rounded-[10px] border border-[#253350] bg-[#18233D]/60 px-3.5 py-2.5">
                <span className="font-['Space_Grotesk'] text-[10px] font-bold uppercase leading-4 text-[#7C98B6]">
                  GUEST NAME
                </span>
                <span className="font-sans text-xs text-[#E2E8F0]">
                  Add guest details
                </span>
              </div>

              <div className="flex flex-col gap-[3px] rounded-[10px] border border-[#253350] bg-[#18233D]/60 px-3.5 py-2.5">
                <span className="font-['Space_Grotesk'] text-[10px] font-bold uppercase leading-4 text-[#7C98B6]">
                  PICKUP
                </span>
                <span className="font-sans text-xs text-[#E2E8F0]">
                  Reception lobby
                </span>
              </div>

              <div className="flex flex-col gap-[3px] rounded-[10px] border border-[#253350] bg-[#18233D]/60 px-3.5 py-2.5">
                <span className="font-['Space_Grotesk'] text-[10px] font-bold uppercase leading-4 text-[#7C98B6]">
                  DESTINATION
                </span>
                <span className="font-sans text-xs text-[#E2E8F0]">
                  Where to?
                </span>
              </div>

              <div className="flex flex-col gap-[3px] rounded-[10px] border border-[#253350] bg-[#18233D]/60 px-3.5 py-2.5">
                <span className="font-['Space_Grotesk'] text-[10px] font-bold uppercase leading-4 text-[#7C98B6]">
                  TIMING
                </span>
                <span className="font-sans text-xs text-[#E2E8F0]">
                  Now or scheduled
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Policy / Payer */}
          <div className="flex flex-col justify-start rounded-[20px] border border-[#222E48] bg-[#11192C] p-5 shadow-lg">
            <span className="font-['Space_Grotesk'] text-xs font-bold uppercase tracking-tight text-[#7C98B6]">
              POLICY / PAYER
            </span>

            <div className="mt-4 flex flex-col font-sans text-xs">
              <div className="flex flex-col gap-[3px] border-b border-[#253350] pb-3.5 pt-1">
                <span className="text-xs text-[#7C98B6]">POLICY CHECK</span>
                <span className="font-['Space_Grotesk'] text-xs font-semibold text-white">
                  In progress
                </span>
              </div>

              <div className="flex flex-col gap-[3px] border-b border-[#253350] py-3.5">
                <span className="text-xs text-[#7C98B6]">PAYER</span>
                <span className="font-['Space_Grotesk'] text-xs font-semibold text-white">
                  Organization
                </span>
              </div>

              <div className="flex flex-col gap-[3px] pt-3.5">
                <span className="text-xs text-[#7C98B6]">COST CENTER</span>
                <span className="font-['Space_Grotesk'] text-xs font-semibold text-white">
                  Where configured
                </span>
              </div>
            </div>
          </div>

          {/* Card 3: Guest Trip-Information View */}
          <div className="flex flex-col justify-start rounded-[20px] border border-[#222E48] bg-[#11192C] p-5 shadow-lg">
            <span className="font-['Space_Grotesk'] text-xs font-bold uppercase tracking-tight text-[#7C98B6]">
              GUEST TRIP-INFORMATION VIEW
            </span>

            <div className="mt-4 flex flex-col gap-3">
              <div className="flex flex-col gap-1 rounded-2xl border border-[#253350] bg-[#18233D]/60 p-4">
                <div className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                  <span className="font-['Space_Grotesk'] text-[10px] font-bold uppercase leading-4 text-[#10B981]">
                    TRIP CONFIRMED
                  </span>
                </div>
                <div className="pt-0.5">
                  <h4 className="font-['Space_Grotesk'] text-xs font-bold leading-5 text-white">
                    Your ride is arranged
                  </h4>
                </div>
                <p className="font-sans text-xs text-[#7C98B6]">
                  Sent through the configured channel — no app install needed.
                </p>
              </div>

              <div className="flex flex-col gap-1 rounded-2xl border border-[#253350] bg-[#18233D]/60 p-4">
                <div className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
                  <span className="font-['Space_Grotesk'] text-[10px] font-bold uppercase leading-4 text-[#60A5FA]">
                    DRIVER
                  </span>
                </div>
                <div className="pt-0.5">
                  <h4 className="font-['Space_Grotesk'] text-xs font-bold leading-5 text-white">
                    Assigned after confirmation
                  </h4>
                </div>
                <p className="font-sans text-xs text-[#7C98B6]">
                  Never shown before canonical assignment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
