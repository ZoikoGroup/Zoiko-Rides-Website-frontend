"use client";

import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, Search, Accessibility, CircleCheck, CirclePlus } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function ReportHeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-gray-900 py-14 sm:py-18 lg:py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col gap-12 px-6 sm:px-10 lg:px-16">
        {/* Upper Hero Row: Heading, Copy, CTA and Phone Image */}
        <div className="flex flex-col items-center justify-between gap-12 lg:flex-row lg:gap-14">
          {/* Left Column */}
          <div className="flex flex-1 flex-col items-start gap-5">
            <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-tight text-yellow-500">
              SAFETY &amp; ACCESSIBILITY — REPORT AN ISSUE
            </span>

            <div className="flex flex-col gap-3">
              <h1 className="max-w-[600px] font-['Space_Grotesk'] text-4xl font-bold leading-[1.12] text-white sm:text-5xl">
                Report a non-emergency issue with a ride or service.
              </h1>
              <p className="max-w-[520px] font-['Inter'] text-base font-normal leading-relaxed text-slate-300">
                Lost something, a fare question, a service problem, or an accessibility concern? Tell us what happened and we&apos;ll route it to the right team — with your trip context attached automatically where you&apos;re signed in.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="#seven-topics"
                className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3.5 font-['Inter'] text-base font-bold text-white shadow-lg shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0"
              >
                Choose an issue
              </Link>
              <Link
                href="#review-submit-status"
                className="inline-flex items-center justify-center rounded-full border border-white/50 bg-transparent px-6 py-3.5 font-['Inter'] text-base font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 active:translate-y-0"
              >
                How reports are handled
              </Link>
            </div>
          </div>

          {/* Right Column: Hero Image */}
          <div className="relative h-80 w-full max-w-[496px] flex-1 overflow-hidden rounded-[20px] shadow-2xl sm:h-96 lg:h-[380px]">
            <Image
              src="/images/report-an-issue/Gradient (2).png"
              alt="Person holding phone with Zoiko app"
              fill
              className="object-cover object-center"
              priority
              sizes="(max-width: 1024px) 100vw, 496px"
            />
          </div>
        </div>

        {/* Lower Row: 4 Quick Gateway Cards */}
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Card 1: Rider Safety / SOS */}
          <div className="flex flex-col justify-between rounded-[20px] border border-yellow-500/40 bg-linear-to-r from-orange-950 to-zinc-900 p-5 shadow-xs transition-all hover:border-yellow-500/70 hover:shadow-md">
            <div className="flex flex-col gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-500/20">
                <AlertTriangle className="h-4 w-4 text-yellow-500" />
              </div>
              <h3 className="font-['Space_Grotesk'] text-sm font-bold text-white">
                Rider safety / SOS
              </h3>
              <p className="font-['Inter'] text-xs font-normal leading-5 text-neutral-300">
                For urgent or immediate danger on a trip.
              </p>
            </div>
            <div className="pt-4">
              <Link
                href="/rider-safety"
                className="inline-flex w-full items-center justify-center rounded-full bg-yellow-500 px-3 py-2.5 font-['Inter'] text-xs font-bold text-orange-950 transition-all hover:bg-yellow-400 active:scale-98"
              >
                Open Rider safety
              </Link>
            </div>
          </div>

          {/* Card 2: Driver Safety / SOS */}
          <div className="flex flex-col justify-between rounded-[20px] border border-yellow-500/40 bg-linear-to-r from-orange-950 to-zinc-900 p-5 shadow-xs transition-all hover:border-yellow-500/70 hover:shadow-md">
            <div className="flex flex-col gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-500/20">
                <AlertTriangle className="h-4 w-4 text-yellow-500" />
              </div>
              <h3 className="font-['Space_Grotesk'] text-sm font-bold text-white">
                Driver safety / SOS
              </h3>
              <p className="font-['Inter'] text-xs font-normal leading-5 text-neutral-300">
                For urgent or immediate danger on a trip.
              </p>
            </div>
            <div className="pt-4">
              <Link
                href="/driver-safety"
                className="inline-flex w-full items-center justify-center rounded-full bg-yellow-500 px-3 py-2.5 font-['Inter'] text-xs font-bold text-orange-950 transition-all hover:bg-yellow-400 active:scale-98"
              >
                Open Driver safety
              </Link>
            </div>
          </div>

          {/* Card 3: Track an Existing Report */}
          <div className="flex flex-col justify-between rounded-[20px] border border-gray-800 bg-gray-900 p-5 shadow-xs transition-all hover:border-gray-700 hover:shadow-md">
            <div className="flex flex-col gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-400/20">
                <CircleCheck className="h-4 w-4 text-blue-400" />
              </div>
              <h3 className="font-['Space_Grotesk'] text-sm font-bold text-white">
                Track an existing report
              </h3>
              <p className="font-['Inter'] text-xs font-normal leading-5 text-neutral-300">
                Check the status of a case you already submitted.
              </p>
            </div>
            <div className="pt-4">
              <Link
                href="#review-submit-status"
                className="inline-flex w-full items-center justify-center rounded-full border border-white/50 px-3 py-2.5 font-['Inter'] text-xs font-bold text-white transition-all hover:border-white hover:bg-white/10 active:scale-98"
              >
                View case status
              </Link>
            </div>
          </div>

          {/* Card 4: Accessibility Issue */}
          <div className="flex flex-col justify-between rounded-[20px] border border-gray-800 bg-gray-900 p-5 shadow-xs transition-all hover:border-gray-700 hover:shadow-md">
            <div className="flex flex-col gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-400/20">
                <CirclePlus className="h-4 w-4 text-blue-400" />
              </div>
              <h3 className="font-['Space_Grotesk'] text-sm font-bold text-white">
                Accessibility issue
              </h3>
              <p className="font-['Inter'] text-xs font-normal leading-5 text-neutral-300">
                Unmet assistance need or accessible-ride concern.
              </p>
            </div>
            <div className="pt-4">
              <Link
                href="#accessibility-flow"
                className="inline-flex w-full items-center justify-center rounded-full border border-white/50 px-3 py-2.5 font-['Inter'] text-xs font-bold text-white transition-all hover:border-white hover:bg-white/10 active:scale-98"
              >
                Report accessibility issue
              </Link>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
