"use client";

import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, ArrowRight, Lock } from "lucide-react";

interface PeopleDelegatesHeroProps {
  onFindClick: () => void;
}

export default function PeopleDelegatesHero({
  onFindClick,
}: PeopleDelegatesHeroProps) {
  return (
    <section className="w-full bg-white px-5 py-12 sm:px-8 md:px-12 lg:px-20 lg:py-16 xl:px-36">
      <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-12 lg:flex-row lg:gap-16">
        {/* Left Column: Heading, Subtitle & CTAs */}
        <div className="flex flex-1 flex-col items-start">
          <h1 className="font-['Space_Grotesk'] text-4xl font-semibold leading-[1.15] text-[#0B1528] sm:text-5xl lg:text-[53px]">
            People &amp; delegates
          </h1>

          <p className="mt-3 max-w-[500px] font-['Inter'] text-base font-normal leading-7 text-[#334155] sm:text-lg">
            Manage travelers, roles and delegated booking permissions.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onFindClick}
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#2563EB] px-6 py-3.5 font-['Inter'] text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#1D4ED8]"
            >
              Find what you need
            </button>

            <Link
              href="/create-business-account"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-gray-300 bg-white px-6 py-3.5 font-['Inter'] text-sm font-semibold text-[#0B1528] transition-all duration-200 hover:border-gray-400 hover:bg-gray-50"
            >
              Open people management
            </Link>
          </div>

          {/* Governance Notice */}
          <div className="mt-8 flex max-w-[520px] items-start gap-3 border-t border-gray-200 pt-6">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-[#2563EB]">
              <Lock className="h-5 w-5" />
            </div>
            <p className="font-['Inter'] text-xs font-normal leading-5 text-[#475569] sm:text-sm">
              Guidance explains roles and delegation. Actual people, access and
              permission changes happen only in the authorized Zoiko Rides
              business workflow.
            </p>
          </div>
        </div>

        {/* Right Column: Hero Image with Floating Badge */}
        <div className="relative flex flex-1 items-center justify-center lg:justify-end">
          <div className="relative h-[360px] w-full max-w-[520px] overflow-hidden rounded-3xl sm:h-[420px] lg:h-[470px]">
            <Image
              src="/images/business-people-delegates/Two colleagues sharing a business ride.png"
              alt="Two colleagues sharing a business ride"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Floating Delegation Indicator Badge */}
          <div className="absolute -bottom-6 left-1/2 flex -translate-x-1/2 flex-wrap items-center gap-3 rounded-2xl bg-white px-5 py-3.5 shadow-[0px_18px_50px_0px_rgba(18,19,28,0.16)] sm:bottom-6 sm:left-10 sm:translate-x-0">
            {/* Delegate Badge */}
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 font-['Space_Grotesk'] text-sm font-bold text-[#2563EB]">
                D
              </div>
              <div className="flex flex-col">
                <span className="font-['Inter'] text-xs font-bold text-[#0B1528] sm:text-sm">
                  Delegate
                </span>
                <span className="font-['Inter'] text-[11px] text-[#64748B]">
                  books a ride
                </span>
              </div>
            </div>

            {/* Connecting Arrow */}
            <div className="flex items-center px-1 text-[#2563EB]">
              <ArrowRight className="h-4 w-4" />
            </div>

            {/* Traveler Badge */}
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-cyan-50 font-['Space_Grotesk'] text-sm font-bold text-[#0284C7]">
                T
              </div>
              <div className="flex flex-col">
                <span className="font-['Inter'] text-xs font-bold text-[#0B1528] sm:text-sm">
                  for a traveler
                </span>
                <span className="font-['Inter'] text-[11px] text-[#64748B]">
                  within company policy
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
