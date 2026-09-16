"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function PartnershipRequirementsHeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-zinc-900 pb-32 pt-20 sm:pb-36 sm:pt-24 lg:pb-40 lg:pt-28">
      {/* Background Image with Dark Gradient Overlay */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/fleet-and-partner-requirements/Hero Section.png"
          alt="Partnership Requirements"
          fill
          className="object-cover "
          priority
        />
      </div>

      
      <ScrollReveal className="relative mx-auto flex w-full max-w-[1360px] flex-col items-start gap-6 px-6 sm:px-10 lg:px-16">

        {/* Title */}
        <h1 className="font-['Space_Grotesk'] text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
          Partnership requirements
        </h1>

        {/* Subtitle */}
        <p className="max-w-[800px] font-sans text-base font-normal leading-relaxed text-slate-200 sm:text-lg sm:leading-8">
          Understand what&apos;s needed to become a Zoiko Rides fleet or transport partner. Requirements vary by market, jurisdiction and participation model.
        </p>

        {/* Action Buttons */}
        <div className="mt-2 flex flex-wrap items-center gap-4">
          <Link
            href="/fleet-enquiries"
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-8 py-4 font-sans text-base font-semibold text-white shadow-lg shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0"
          >
            Start an enquiry
          </Link>
          <Link
            href="#faq"
            className="inline-flex items-center justify-center rounded-lg border-2 border-white/80 bg-white px-8 py-3.5 font-sans text-base font-semibold text-[#0A1128] transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-100 active:translate-y-0"
          >
            See common questions
          </Link>
        </div>
            </ScrollReveal>
    </section>
  );
}
