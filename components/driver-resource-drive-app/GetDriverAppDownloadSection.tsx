"use client";

import Image from "next/image";
import Link from "next/link";
import { Apple, Smartphone } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function GetDriverAppDownloadSection() {
  return (
    <section
      id="download-driver-app"
      className="bg-white py-16 sm:py-24 overflow-hidden border-b border-stone-200/60"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col items-center gap-12 sm:gap-16">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col items-center text-center gap-3">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-zinc-900 leading-tight">
            Get the Driver app
          </h2>
          <p className="text-slate-600 text-base sm:text-lg font-normal font-sans max-w-xl">
            Download the Driver app from your device&apos;s official app store to get started
            with your driver journey.
          </p>
        </ScrollReveal>

        {/* Download Block: Phone + Buttons & QR Code Card */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-14 w-full max-w-4xl">
          {/* Left: Phone Mockup & Download Store Badges */}
          <ScrollReveal delay={0.05} className="flex flex-col items-center gap-6">
            <div className="relative w-72 sm:w-80 aspect-square rounded-[24px] overflow-hidden shadow-[0px_20px_50px_0px_rgba(0,0,0,0.12)] bg-slate-50">
              <Image
                src="/images/driver-resource-driver-app/Background.png"
                alt="Zoiko Rides Driver App on Smartphone"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 288px, 320px"
              />
            </div>

            {/* Store Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#FF6600] hover:bg-[#E65C00] active:bg-[#CC5200] text-white rounded-xl text-sm font-bold font-sans transition-colors shadow-sm"
              >
                <span>Download for iOS</span>
              </Link>
              <Link
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#FF6600] hover:bg-[#E65C00] active:bg-[#CC5200] text-white rounded-xl text-sm font-bold font-sans transition-colors shadow-sm"
              >
                <span>Download for Android</span>
              </Link>
            </div>
          </ScrollReveal>

          {/* Right: QR Code Card */}
          <ScrollReveal delay={0.1} className="flex flex-col items-center">
            <div className="w-64 p-6  flex flex-col items-center gap-4">
              <div className="relative w-40 aspect-square rounded-xl overflow-hidden bg-slate-50">
                <Image
                  src="/images/driver-resource-driver-app/Background+Border.png"
                  alt="Scan QR Code to download Zoiko Driver App"
                  fill
                  className="object-contain"
                  sizes="160px"
                />
              </div>
             
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
