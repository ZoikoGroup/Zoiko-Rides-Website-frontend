"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function FleetHeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#0A1128] text-white py-14 lg:py-20">
      {/* Background Graphic */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-30">
        <Image
          src="/images/fleet-operators/section-1bg.png"
          alt="Fleet network background"
          fill
          priority
          className="object-cover object-center"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-7 flex flex-col justify-start items-start">
            <ScrollReveal className="w-full max-w-[600px]">
              <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-bold font-heading text-white leading-[1.1] tracking-tight">
                Connect your fleet to<br />a governed mobility<br />network.
              </h1>

              <p className="mt-6 text-base sm:text-lg font-normal text-white/75 font-sans leading-relaxed">
                Qualified fleet operators may participate through approved API federation, connector
                integration, or a Zoiko-managed operating path. Driver and vehicle eligibility,
                capacity, service quality, safety, commercial roles, and settlement remain governed by
                the applicable market, contract, and onboarding review.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
                <Link
                  href="/fleet-operators/enquiry"
                  className="h-12 px-8 py-3.5 bg-[#245DFF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-2xl text-base font-bold font-heading inline-flex items-center justify-center gap-2 transition-all duration-200 shadow-sm"
                >
                  Start a fleet enquiry
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/driver-requirements"
                  className="h-12 px-8 py-3.5 bg-white hover:bg-slate-100 text-[#245DFF] rounded-2xl outline outline-2 outline-offset-[-2px] outline-[#245DFF] text-base font-bold font-heading inline-flex items-center justify-center transition-all duration-200"
                >
                  Review operator requirements
                </Link>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Image Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <ScrollReveal delay={0.15} className="w-full max-w-[480px]">
              <div className="relative aspect-[468/400] w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                <Image
                  src="/images/fleet-operators/Overlay+Border.png"
                  alt="Connected fleet of vehicles"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
