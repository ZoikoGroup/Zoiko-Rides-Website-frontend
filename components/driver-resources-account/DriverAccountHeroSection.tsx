"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function DriverAccountHeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-zinc-900 py-20 sm:py-24 md:py-28">
      {/* Background Image with Dark Gradient Overlay */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/driver-resources-account/Hero Section (2).png"
          alt="Understand your driver account"
          fill
          className="object-cover "
          priority
        />
      </div>

      
      <ScrollReveal className="relative mx-auto flex w-full max-w-[1360px] flex-col items-start gap-6 px-6 sm:px-10 lg:px-16">

        {/* Title */}
        <h1 className="max-w-[560px] font-['Space_Grotesk'] text-4xl font-bold leading-[1.15] text-white sm:text-5xl md:text-[52px]">
          Understand your driver account, verification, status and next steps.
        </h1>

        {/* Subtitle */}
        <p className="max-w-[620px] font-sans text-base font-normal leading-relaxed text-slate-200 sm:text-xm sm:leading-8">
          Your driver account connects identity, profile, <br/>verification, market requirements, vehicle eligibility,<br/> readiness and governed review.
        </p>

        {/* Action Buttons */}
        <div className="mt-2 flex flex-wrap items-center gap-4">
          <Link
            href="/drive-application"
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-8 py-4 font-sans text-base font-semibold text-white shadow-lg shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0"
          >
            Open your driver account
          </Link>
          <Link
            href="#faq"
            className="inline-flex items-center justify-center rounded-lg border-2 border-white/80 bg-white px-8 py-3.5 font-sans text-base font-semibold text-[#0A1128] transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-100 active:translate-y-0"
          >
            Get account help
          </Link>
        </div>
            </ScrollReveal>
    </section>
  );
}
