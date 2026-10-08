"use client";

import Image from "next/image";
import Link from "next/link";
import { Info, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";

interface SafetyAccessibilityHeroProps {
  onFindClick?: () => void;
}

export default function SafetyAccessibilityHero({
  onFindClick,
}: SafetyAccessibilityHeroProps) {
  return (
    <section className="relative w-full bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-12 xl:px-24">
      <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-12 lg:flex-row lg:gap-16">
        
        {/* Left Content Column */}
        <div className="flex flex-1 flex-col items-start text-left">
          {/* Eyebrow badge */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-700">
            <ShieldCheck className="h-4 w-4 text-blue-600" />
            <span>BUSINESS TRAVEL GUIDANCE</span>
          </div>

          {/* Heading */}
          <h1 className="font-['Space_Grotesk'] text-4xl font-semibold leading-[1.12] tracking-tight text-[#0B1528] sm:text-5xl lg:text-[52px]">
            Safety &amp; accessibility
          </h1>

          {/* Subtitle */}
          <p className="mt-5 max-w-[520px] font-['Inter'] text-base font-normal leading-7 text-[#475569] sm:text-lg">
            Prepare accessibility and assistance needs, understand safety guidance, and find the right help for business travel.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              onClick={onFindClick}
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#2457FF] px-7 py-3 text-base font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Find what you need
            </button>
            <Link
              href="/create-business-account"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#D1D5DB] bg-white px-7 py-3 text-base font-semibold text-[#0B1528] transition-all duration-200 hover:border-gray-400 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300"
            >
              <span>Add assistance needs</span>
              <ArrowRight className="h-4 w-4 text-gray-500" />
            </Link>
          </div>

          {/* Disclaimer / Note */}
          <div className="mt-8 flex max-w-[540px] items-start gap-3.5 border-t border-gray-100 pt-6">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gray-100 text-blue-600">
              <Info className="h-5 w-5" />
            </div>
            <p className="font-['Inter'] text-xs leading-5 text-[#64748B] sm:text-sm">
              Assistance requests help Zoiko Rides match required capabilities. They do not guarantee a particular vehicle or availability unless the current booking flow confirms it.
            </p>
          </div>
        </div>

        {/* Right Image Column */}
        <div className="relative w-full flex-1 max-w-[580px]">
          <div className="relative aspect-[580/460] w-full overflow-hidden rounded-3xl shadow-lg ring-1 ring-black/5">
            <Image
              src="/images/business-safety-and-accessibility/Business traveler stepping into a car while checking her phone.png"
              alt="Passenger entering accessible Zoiko vehicle"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 580px"
            />

            {/* Floating Tag Overlay Badges */}
            <div className="absolute bottom-6 left-6 z-10 flex flex-col items-start gap-2.5">
              <div className="inline-flex items-center gap-2.5 rounded-full bg-white/95 px-4 py-2.5 shadow-[0px_10px_30px_rgba(18,19,28,0.18)] backdrop-blur-md">
                <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#0B6E58]/15 ring-2 ring-[#0B6E58]">
                  <CheckCircle2 className="h-3 w-3 text-[#0B6E58]" />
                </span>
                <span className="font-['Inter'] text-xs font-semibold text-[#0B1528] sm:text-sm">
                  Step-free entry
                </span>
              </div>

              <div className="inline-flex items-center gap-2.5 rounded-full bg-white/95 px-4 py-2.5 shadow-[0px_10px_30px_rgba(18,19,28,0.18)] backdrop-blur-md">
                <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#0B6E58]/15 ring-2 ring-[#0B6E58]">
                  <CheckCircle2 className="h-3 w-3 text-[#0B6E58]" />
                </span>
                <span className="font-['Inter'] text-xs font-semibold text-[#0B1528] sm:text-sm">
                  Extra boarding time
                </span>
              </div>

              <div className="inline-flex items-center gap-2.5 rounded-full bg-white/95 px-4 py-2.5 shadow-[0px_10px_30px_rgba(18,19,28,0.18)] backdrop-blur-md">
                <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#0B6E58]/15 ring-2 ring-[#0B6E58]">
                  <CheckCircle2 className="h-3 w-3 text-[#0B6E58]" />
                </span>
                <span className="font-['Inter'] text-xs font-semibold text-[#0B1528] sm:text-sm">
                  Text-first contact
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
