"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function DriveLocallyHeroSection() {
  return (
    <section className="relative overflow-hidden bg-zinc-900">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/where-we-ride-drive-locally/Hero Section.png"
          alt="Drive Locally Hero"
          fill
          priority
          className="object-cover object-center"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-900/40 via-zinc-900/60 to-zinc-900/90" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="max-w-3xl">
          <ScrollReveal>
            <h1 className="text-4xl font-bold tracking-tight text-white font-['Space_Grotesk'] sm:text-5xl lg:text-[52px] leading-tight lg:leading-[60px]">
              See where you can drive and<br />what you need to start.
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <p className="mt-6 text-base leading-7 text-white/90 font-['Inter'] max-w-2xl">
              Check whether a source-approved driver pathway is published for your area, understand the local requirement categories, and continue to the governed onboarding process when applications are open.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.16}>
            <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
              <a
                href="#search-availability"
                className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-8 py-4 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 transition-colors font-['Space_Grotesk']"
              >
                Check driver availability
              </a>
              <a
                href="#requirements"
                className="inline-flex items-center justify-center rounded-xl border-2 border-white bg-transparent px-8 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors font-['Space_Grotesk']"
              >
                Review local driver requirements
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
