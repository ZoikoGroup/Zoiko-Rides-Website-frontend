"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function FleetApplicationFinalCtaSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal>
          {/* Rounded-3xl Card Container */}
          <div className="relative mx-auto max-w-[1160px] overflow-hidden rounded-3xl bg-zinc-900 shadow-xl">
            {/* Background Image with Dark Tint Overlay */}
            <div className="absolute inset-0 z-0">
              <Image
                src="/images/start-application/Complementary - Section 18_ Final CTA (1).png"
                alt="Not ready to apply yet"
                fill
                className="object-cover object-center brightness-[0.4]"
                sizes="(max-width: 1200px) 100vw, 1160px"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/80 via-zinc-900/70 to-zinc-950/80" />
            </div>

            {/* Content Box */}
            <div className="relative z-10 px-6 py-16 sm:px-12 sm:py-20 md:py-24 text-center flex flex-col items-center">
              <h2 className="text-3xl sm:text-4xl lg:text-4xl font-semibold font-heading text-white leading-10">
                Not ready to apply yet?
              </h2>

              <p className="mx-auto mt-4 max-w-[600px] text-lg sm:text-xl font-normal text-zinc-200 font-sans leading-relaxed">
                Learn how partnership works first, or talk to Partnerships about your operation.
              </p>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/fleets-and-transport-partners"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-lg bg-[#2457FF] px-8 py-4 text-base sm:text-lg font-bold text-white shadow-md transition-all duration-200 hover:bg-blue-600 hover:shadow-lg cursor-pointer"
                >
                  Learn how partnership works
                </Link>
                <Link
                  href="/fleet-enquiries"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-lg border-2 border-white bg-transparent px-8 py-4 text-base sm:text-lg font-bold text-white transition-all duration-200 hover:bg-white/10 cursor-pointer"
                >
                  Contact Partnerships
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
