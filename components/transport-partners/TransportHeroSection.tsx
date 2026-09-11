"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function TransportHeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#0A1128] text-white py-20 lg:py-28 min-h-[500px] flex items-center">
      {/* Background Graphic */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <Image
          src="/images/fleet-transport/section-1bg (1).png"
          alt="Transport partners fleet network"
          fill
          priority
          className="object-cover object-center"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 w-full">
        <div className="mx-auto max-w-[1160px]">
          <ScrollReveal className="w-full max-w-[640px]">
            <h1 className="text-4xl sm:text-5xl lg:text-[42px] font-bold font-heading text-white leading-[1.1] tracking-tight">
              Build supply with a partner-<br  />first platform.
            </h1>

            <p className="mt-6 text-base sm:text-lg font-normal text-white/75 font-sans leading-relaxed">
              Bring your transport operation to Zoiko Rides. Choose how to integrate, scale with
              governed quality, and grow on a trusted platform.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
              <Link
                href="/transport-partners/enquiry"
                className="h-12 px-8 py-3.5 bg-[#245DFF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-2xl text-base font-bold font-heading inline-flex items-center justify-center gap-2 transition-all duration-200 shadow-sm"
              >
                Start a partnership enquiry
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/driver-requirements"
                className="h-12 px-8 py-3.5 bg-white hover:bg-slate-100 text-[#245DFF] rounded-2xl outline outline-2 outline-offset-[-2px] outline-[#245DFF] text-base font-bold font-heading inline-flex items-center justify-center transition-all duration-200"
              >
                View requirements
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
