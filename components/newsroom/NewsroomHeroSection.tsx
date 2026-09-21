"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function NewsroomHeroSection() {
  return (
    <section className="w-full bg-white py-14 sm:py-16 lg:py-20 border-b border-stone-100">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12">
          {/* Left Text Content */}
          <ScrollReveal className="flex-1 flex flex-col justify-start items-start gap-5">
            <h1 className="text-zinc-900 text-4xl sm:text-5xl font-bold font-['Space_Grotesk'] leading-[1.15] tracking-tight max-w-[540px]">
              Official updates from Zoiko Rides
            </h1>
            <p className="text-gray-800 text-base sm:text-sm font-normal font-['Inter'] leading-7 max-w-[580px]">
              Read source-approved company and product announcements, corrections and media statements. Live availability and operational status remain with their dedicated pages.
            </p>
          </ScrollReveal>

          {/* Right Hero Image */}
          <ScrollReveal delay={0.1} className="w-full lg:w-[480px] xl:w-[512px] shrink-0">
            <div className="relative w-full h-[260px] sm:h-[314px] rounded-2xl overflow-hidden bg-gradient-to-tr from-gray-100 to-gray-50 shadow-sm border border-stone-200/60">
              <Image
                src="/images/newsroom/Happy passengers in a ride.png"
                alt="Official news updates from Zoiko Rides"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 512px"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
