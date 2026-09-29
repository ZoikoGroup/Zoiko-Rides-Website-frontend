"use client";

import Image from "next/image";
import Link from "next/link";
import { AlertCircle, Shield } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function LostItemHeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-zinc-900 py-14 sm:py-18 lg:py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center justify-between gap-12 px-6 sm:px-10 lg:flex-row lg:gap-14 lg:px-16">
        {/* Left Column: Text, Actions & Notices */}
        <div className="flex flex-1 flex-col items-start gap-5">
          <span className="font-['Inter'] text-xs font-semibold uppercase tracking-wide text-indigo-300">
            Help &amp; Support
          </span>

          <div className="flex flex-col gap-3">
            <h1 className="max-w-[520px] font-['Space_Grotesk'] text-4xl font-bold leading-[1.12] text-white sm:text-5xl">
              Lost an item during a ride ?
            </h1>
            <p className="max-w-[480px] font-['Inter'] text-base font-normal leading-relaxed text-neutral-300">
              Report an item you believe was left during a Zoiko Rides journey and we&apos;ll route it through our support process. Recovery, timing, and contact methods depend on that process and aren&apos;t guaranteed by this page.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/report-an-issue"
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3.5 font-['Inter'] text-base font-semibold text-white shadow-lg shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0"
            >
              Report a lost item
            </Link>
            <Link
              href="#step-1"
              className="inline-flex items-center justify-center rounded-full border border-white/30 bg-transparent px-6 py-3.5 font-['Inter'] text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 active:translate-y-0"
            >
              Choose a recent ride
            </Link>
          </div>

          {/* Urgent Safety Detour Link */}
          <div className="pt-1">
            <Link
              href="/safety/rider-safety"
              className="inline-flex items-center gap-1.5 font-['Inter'] text-sm font-semibold text-orange-300 transition-colors hover:text-orange-200 hover:underline"
            >
              <Shield className="h-4 w-4 shrink-0 text-orange-300" />
              <span>Need urgent safety help instead?</span>
            </Link>
          </div>

          {/* Sensitive Details Notice Pill */}
          <div className="flex max-w-[480px] items-start gap-2.5 rounded-xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-xs">
            <Shield className="mt-0.5 h-4 w-4 shrink-0 text-indigo-300" />
            <p className="font-['Inter'] text-xs font-normal leading-5 text-slate-300">
              Don&apos;t include passwords, payment-card data, ID numbers, or other sensitive details in your item description.
            </p>
          </div>
        </div>

        {/* Right Column: Hero Image */}
        <div className="relative h-80 w-full max-w-[480px] flex-1 overflow-hidden rounded-2xl shadow-2xl sm:h-96 lg:h-[380px]">
          <Image
            src="/images/lost-item/Interior.png"
            alt="Lost leather item in car interior"
            fill
            className="object-cover object-center"
            priority
            sizes="(max-width: 1024px) 100vw, 480px"
          />
        </div>
      </ScrollReveal>
    </section>
  );
}
