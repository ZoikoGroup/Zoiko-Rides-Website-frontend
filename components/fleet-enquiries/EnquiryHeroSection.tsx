"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function EnquiryHeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#0A1128] text-white pt-20 pb-28 lg:pt-28 lg:pb-36 min-h-[520px] flex flex-col justify-center items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-25">
        <Image
          src="/images/fleet-enquries/section-1bg (2).webp"
          alt="Partnership enquiry background"
          fill
          priority
          className="object-cover object-center"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 w-full">
        <div className="mx-auto max-w-[1000px] flex flex-col items-center text-center gap-10">
          {/* Main Hero Copy */}
          <ScrollReveal className="max-w-[800px] flex flex-col items-center">
            <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-bold font-heading text-white leading-[1.1] tracking-tight">
              Start your Partnership Enquiry
            </h1>

            <p className="mt-5 text-base sm:text-xm font-normal text-white/90 font-sans max-w-[680px] leading-relaxed">
              Tell us about your operation. We&apos;ll review your fit and guide you to the right path.
            </p>
          </ScrollReveal>

          {/* Floating Partner Support Card */}
          <ScrollReveal delay={0.15} className="w-full max-w-[880px]">
            <div className="w-full bg-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl border border-slate-200 text-left">
              <div className="flex flex-col gap-1 text-center sm:text-left">
                <h3 className="text-base sm:text-lg font-bold font-heading text-[#0F172A]">
                  Already a Zoiko partner?
                </h3>
                <p className="text-xs sm:text-sm font-normal text-[#64748B] font-sans">
                  Access your account and support portal.
                </p>
              </div>

              <Link
                href="/fleet-and-partner-support"
                className="h-12 px-8 py-3.5 bg-[#245DFF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-2xl text-base font-bold font-heading inline-flex items-center justify-center shrink-0 transition-all duration-200 shadow-sm"
              >
                Go to partner support
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
