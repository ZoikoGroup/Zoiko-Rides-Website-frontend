"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookmarkCheck } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function KeepOriginalRequestFinalCtaSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-32">
        <ScrollReveal>
          <div className="relative w-full rounded-3xl overflow-hidden bg-[#0A1224] text-white shadow-2xl border border-slate-800 min-h-[380px] sm:min-h-[440px] flex items-center justify-center p-8 sm:p-14 lg:p-20 text-center">
            {/* Background Image Texture */}
            <div className="absolute inset-0 z-0 pointer-events-none ">
              <Image
                src="/images/airport-alternatives/Frame 156.png"
                alt="Keep request background"
                fill
                className="object-cover object-center"
              />
            </div>

            {/* Subtle Gradient Shade */}
            <div className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-b from-[#0A1224]/80 via-[#0A1224]/60 to-[#0A1224]/90" />

            {/* Foreground Content */}
            <div className="relative z-10 max-w-[700px] flex flex-col items-center gap-6">
              

              <div className="flex flex-col gap-3">
                <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold font-heading text-white leading-tight tracking-tight">
                  Prefer to keep your original <br className="hidden sm:inline" />
                  request?
                </h2>
                <p className="text-base sm:text-lg font-normal font-sans text-neutral-200 leading-relaxed max-w-[580px] mx-auto">
                  It stays saved exactly as you entered it. You can come back and check alternatives at any time.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
                <Link
                  href="/airport-rides"
                  className="h-12 px-8 bg-[#2457FF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-xl text-base font-semibold font-sans inline-flex items-center justify-center gap-2 transition-all duration-200 shadow-lg shadow-blue-600/30"
                >
                  Keep my current request
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/airport-rides"
                  className="h-12 px-8 bg-transparent hover:bg-white/10 active:bg-white/20 text-white rounded-xl border border-white/70 text-base font-semibold font-sans inline-flex items-center justify-center transition-all duration-200"
                >
                  Back to airport rides
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
