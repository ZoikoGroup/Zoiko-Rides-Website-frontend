"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function ContinueAppSection() {
  return (
    <section className="py-20 bg-[#F7F8F9]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Section Heading - Left aligned */}
          <div className="mb-8">
            <h2 className="text-4xl font-bold tracking-tight text-[#0B1528] font-sans leading-10">
              Continue right where you left off
            </h2>
          </div>

          {/* App Download Area */}
          <div className="flex flex-col lg:flex-row justify-center items-center gap-12 lg:gap-14 pt-4">
            {/* Left: Phone Image & Orange Store Buttons */}
            <div className="flex-1 flex flex-col justify-center items-center gap-6">
              <div className="relative w-full max-w-[486px] h-80 sm:h-96 rounded-[20px] overflow-hidden">
                <Image
                  src="/images/locations/Background (30).png"
                  alt="Download Zoiko Rides App"
                  fill
                  className="object-contain object-center rounded-[20px]"
                  sizes="(max-width: 768px) 100vw, 486px"
                />
              </div>

              {/* Orange Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/download-app"
                  className="px-6 py-3 bg-[#FF6B00] hover:bg-[#E66000] active:bg-[#CC5500] text-white rounded-lg text-sm font-bold font-sans text-center transition-colors shadow-xs"
                >
                  Download for iOS
                </Link>

                <Link
                  href="/download-app"
                  className="px-6 py-3 bg-[#FF6B00] hover:bg-[#E66000] active:bg-[#CC5500] text-white rounded-lg text-sm font-bold font-sans text-center transition-colors shadow-xs"
                >
                  Download for Android
                </Link>
              </div>
            </div>

            {/* Right: QR Code Card */}
            <div className="white flex flex-col justify-start items-start gap-4 ">
              <div className="relative size-36 rounded-xl overflow-hidden bg-slate-50 p-1">
                <Image
                  src="/images/locations/Background+Border (1).png"
                  alt="Scan to download app"
                  fill
                  className="object-contain"
                  sizes="154px"
                />
              </div>

              
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
