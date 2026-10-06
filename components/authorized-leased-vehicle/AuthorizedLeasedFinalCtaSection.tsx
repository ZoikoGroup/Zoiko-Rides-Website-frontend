"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function AuthorizedLeasedFinalCtaSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal>
          <div className="relative w-full max-w-[1160px] mx-auto rounded-3xl overflow-hidden shadow-2xl min-h-[380px] sm:min-h-[400px] flex items-center justify-center p-8 sm:p-12 lg:p-16 text-center">
            {/* Background Texture Image */}
            <div className="absolute inset-0 z-0">
              <Image
                src="/images/authorized-leased-vehicle/Complementary - Section 18_ Final CTA.png"
                alt="Ready to drive with Zoiko Rides"
                fill
                className="object-cover object-center"
              />
            </div>

            {/* Content Overlay */}
            <div className="relative z-10 flex flex-col items-center gap-6 max-w-2xl">
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold font-heading text-white leading-tight">
                Ready when you are
              </h2>

              <p className="text-base sm:text-lg font-normal font-sans text-neutral-200 leading-relaxed max-w-lg">
                Starting your application doesn’t approve your vehicle. Viewing this page doesn’t create an application.
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-4 w-full">
                <Link
                  href="/start-driving"
                  className="h-14 px-8 bg-[#2457FF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-xl text-base sm:text-lg font-semibold font-sans inline-flex items-center justify-center transition-all duration-200 shadow-lg shadow-blue-500/25 min-w-[200px]"
                >
                  Start Driving
                </Link>
                <Link
                  href="/drive-application"
                  className="h-14 px-8 bg-transparent hover:bg-white/10 active:bg-white/20 text-white rounded-xl border-2 border-white text-base sm:text-lg font-bold font-sans inline-flex items-center justify-center transition-all duration-200 min-w-[200px]"
                >
                  Continue application
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
