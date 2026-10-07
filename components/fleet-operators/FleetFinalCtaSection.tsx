"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function FleetFinalCtaSection() {
  return (
    <section className="relative overflow-hidden bg-[#0A1128] text-white py-20 sm:py-28">
      {/* Background Graphic */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <Image
          src="/images/fleet-operators/cta-bg.png"
          alt="Fleet network connection background"
          fill
          className="object-cover object-center"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="mx-auto max-w-[1160px] flex flex-col justify-start items-center gap-6 text-center">
          <ScrollReveal className="max-w-[700px] flex flex-col items-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-white leading-tight tracking-tight">
              Your next ride starts here.
            </h2>
            <p className="mt-4 text-base sm:text-lg font-normal text-white/75 font-sans leading-relaxed max-w-[600px]">
              Connect with our fleet team to explore how your operation can participate in the Zoiko
              Rides network.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <Link
                href="/fleet-enquiries"
                className="h-12 px-8 py-3.5 bg-[#245DFF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-2xl text-base font-bold font-heading inline-flex items-center justify-center gap-2 transition-all duration-200 shadow-sm"
              >
                Start a fleet enquiry
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/fleet-and-partner-requirements"
                className="h-12 px-8 py-3.5 bg-transparent hover:bg-white/10 text-white rounded-2xl outline outline-2 outline-offset-[-2px] outline-white text-base font-bold font-heading inline-flex items-center justify-center transition-all duration-200"
              >
                Review requirements
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
