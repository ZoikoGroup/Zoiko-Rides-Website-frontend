"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function LocationsFinalCtaSection() {
  return (
    <section className="relative overflow-hidden py-14 text-white flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/locations/finalcta-bg.png"
          alt="Zoiko Cities"
          fill
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-linear-60 from-blue-900/90 from 99% to-stone-500/90 " />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-start items-center">
            {/* Title */}
            <div className="pb-4 flex flex-col justify-start items-center">
              <h2 className="text-center text-white text-4xl font-bold font-sans leading-[60px]">
                Your next ride starts in your city.
              </h2>
            </div>

            {/* Subtitle */}
            <div className="pb-10 flex flex-col justify-start items-center max-w-2xl">
              <p className="text-center text-white/85 text-base font-normal font-sans leading-7">
                Check availability, explore ride options, and continue into booking or driver
                <br className="hidden sm:inline" />
                onboarding wherever Zoiko operates.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="inline-flex flex-wrap justify-center items-center gap-4">
              <Link
                href="/get-a-ride"
                className="px-8 py-4 bg-[#245DFF] hover:bg-blue-600 rounded-2xl shadow-[0px_12px_24px_0px_rgba(36,93,255,0.15)] text-center text-white text-base font-bold font-sans transition-all duration-200 hover:-translate-y-0.5"
              >
                Book a Ride
              </Link>

              <a
                href="#top"
                className="px-8 py-4 bg-white hover:bg-slate-100 rounded-2xl text-center text-[#245DFF] text-base font-bold font-sans transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
              >
                Check Your City
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
