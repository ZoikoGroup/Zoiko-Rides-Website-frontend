"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function ContinueAppSection() {
  return (
    <section className="bg-[#F8F9FA] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Section Heading - Centered */}
          <div className="mb-10 text-center sm:mb-12">
            <h2 className="text-3xl font-bold font-heading tracking-tight text-[#0B1528] sm:text-4xl leading-10">
              Continue right where you left off
            </h2>
          </div>

          {/* App Download Area */}
          <div className="flex flex-col items-center justify-center gap-8 lg:flex-row lg:gap-14">
            {/* Left: Phone Image & Orange Store Buttons */}
            <div className="flex w-full max-w-[450px] flex-col items-center gap-6">
              <div className="relative aspect-square w-full overflow-hidden rounded-[20px] shadow-sm">
                <Image
                  src="/images/locations/app.png"
                  alt="DriverX app in car"
                  fill
                  className="object-cover rounded-[20px]"
                  sizes="(max-width: 768px) 100vw, 450px"
                  priority
                />
              </div>

              {/* Orange Action Buttons */}
              <div className="flex w-full flex-wrap items-center justify-center gap-3">
                <Link
                  href="/download-app"
                  className="rounded-lg bg-[#FF6B00] px-6 py-3 text-center text-sm font-bold font-sans text-white shadow-xs transition-all hover:bg-[#E66000] active:bg-[#CC5500]"
                >
                  Download for iOS
                </Link>

                <Link
                  href="/download-app"
                  className="rounded-lg bg-[#FF6B00] px-6 py-3 text-center text-sm font-bold font-sans text-white shadow-xs transition-all hover:bg-[#E66000] active:bg-[#CC5500]"
                >
                  Download for Android
                </Link>
              </div>
            </div>

            {/* Right: QR Code Card */}
            <div className="w-60 shrink-0">
              <div className="relative overflow-hidden rounded-[20px]">
                <Image
                  src="/images/locations/Background+Border (1).png"
                  alt="Scan to download app"
                  width={240}
                  height={260}
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

