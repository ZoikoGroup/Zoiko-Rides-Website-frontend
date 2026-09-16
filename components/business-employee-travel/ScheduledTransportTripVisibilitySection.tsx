"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function ScheduledTransportTripVisibilitySection() {
  return (
    <section className="relative w-full overflow-hidden bg-gray-900 py-20">
      {/* Background Graphic */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/business-employee-travel/Gradient.png"
          alt="Scheduled transport background"
          fill
          className="object-cover "
        />
      </div>

      
      <ScrollReveal className="relative mx-auto flex w-full max-w-[1360px] flex-col items-start gap-8 px-6 sm:px-10 lg:px-16">

        {/* Header */}
        <div className="flex flex-col items-start gap-3">
          <span className="font-['Space_Grotesk'] text-xs font-semibold tracking-wider text-gray-400 uppercase">
            A SUPPORTING CAPABILITY
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-white sm:text-4xl md:text-[40px]">
            Scheduled transport &amp; trip visibility
          </h2>
          <p className="max-w-[850px] font-sans text-base font-normal leading-7 text-neutral-300">
            Scheduled or recurring business transport is related, not the main story here — airport-specific itinerary assurance belongs to Airport travel.
          </p>
        </div>

        {/* 2 Dark Glass Cards */}
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2">
          {/* Card 1 */}
          <div className="flex flex-col rounded-[20px] border border-gray-800 bg-gray-900/90 p-6 sm:p-8 backdrop-blur-sm shadow-sm transition-all duration-200 hover:border-gray-700">
            <h3 className="font-['Space_Grotesk'] text-lg font-bold text-white sm:text-xl">
              Scheduled / recurring transport
            </h3>
            <p className="mt-3 font-sans text-xs sm:text-sm text-gray-400 leading-relaxed">
              Where supported, planned travel can use governed capacity and proactive protection — only where source-backed. No guarantee language without a real SLA and remedy.
            </p>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col rounded-[20px] border border-gray-800 bg-gray-900/90 p-6 sm:p-8 backdrop-blur-sm shadow-sm transition-all duration-200 hover:border-gray-700">
            <h3 className="font-['Space_Grotesk'] text-lg font-bold text-white sm:text-xl">
              Trip visibility, privacy-filtered
            </h3>
            <p className="mt-3 font-sans text-xs sm:text-sm text-gray-400 leading-relaxed">
              Authorized admins may see status, traveler, trip time and policy/cost context — never broad historical location surveillance.
            </p>
          </div>
        </div>
            </ScrollReveal>
    </section>
  );
}
