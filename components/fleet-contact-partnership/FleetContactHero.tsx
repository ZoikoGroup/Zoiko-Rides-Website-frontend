"use client";

import Image from "next/image";
import Link from "next/link";
import { ShieldAlert, MessageSquare } from "lucide-react";

interface FleetContactHeroProps {
  onStartClick: () => void;
}

export default function FleetContactHero({ onStartClick }: FleetContactHeroProps) {
  return (
    <section className="relative w-full overflow-hidden  px-5 py-16 text-white sm:px-8 md:px-12 lg:px-20 lg:py-20 xl:px-36">
      {/* Background Graphic overlay */}
      <div className="absolute inset-0 z-0 ">
        <Image
          src="/images/fleet-contact-partnership/Section - 01 HERO (3).png"
          alt="Hero Background"
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-12 lg:flex-row lg:gap-16">
        {/* Left Column: Heading, Subtitle & CTAs */}
        <div className="flex flex-1 flex-col items-start">
          <h1 className="font-['Space_Grotesk'] text-4xl font-semibold leading-[1.15] text-white sm:text-5xl lg:text-[53px]">
            Contact Partnerships
          </h1>

          <p className="mt-4 max-w-[540px] font-['Inter'] text-base font-normal leading-7 text-blue-100 sm:text-lg">
            Tell us about your organization, where you operate and what you want
            to discuss. We’ll route your enquiry to the appropriate partnership
            workflow.
          </p>

          {/* Action Row */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStartClick}
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#2563EB] px-7 py-3.5 font-['Inter'] text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#1D4ED8]"
            >
              Start contact request
            </button>

            <Link
              href="/fleet-start-application"
              className="font-['Inter'] text-sm font-semibold text-white underline underline-offset-4 transition-colors hover:text-blue-200 sm:text-base"
            >
              Prefer to apply? Start application
            </Link>
          </div>

          {/* Legal Notice Callout */}
          <div className="mt-8 flex max-w-[582px] items-start gap-3.5 rounded-2xl border border-blue-900/60 bg-blue-950/40 p-4.5">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" />
            <p className="font-['Inter'] text-xs font-normal leading-6 text-blue-200 sm:text-sm">
              Submitting this form does not approve your fleet, vehicles,
              drivers, market eligibility, integration or commercial terms.
            </p>
          </div>
        </div>

        {/* Right Column: Imagery Composition */}
        <div className="flex flex-1 flex-col gap-4">
          {/* Top Main Image */}
          <div className="relative h-[240px] w-full overflow-hidden rounded-3xl sm:h-[280px]">
            <Image
              src="/images/fleet-contact-partnership/Two business passengers in the back of a car.png"
              alt="Two business passengers in the back of a car"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Bottom Grid: Secondary Image + Brand Card */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="relative h-[220px] w-full overflow-hidden rounded-3xl sm:h-[240px]">
              <Image
                src="/images/fleet-contact-partnership/Driver and passenger in a car.png"
                alt="Driver and passenger in a car"
                fill
                className="object-cover"
              />
            </div>

            {/* Blue Brand Card */}
            <div className="flex min-h-[220px] flex-col justify-between rounded-3xl bg-[#2563EB] p-6 text-white shadow-md sm:min-h-[240px]">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/20">
                <MessageSquare className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-['Space_Grotesk'] text-xl font-semibold leading-tight text-white sm:text-2xl">
                One enquiry. We<br />route it to the right<br />team.
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
