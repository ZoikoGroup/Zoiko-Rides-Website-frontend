"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function SafetyHeroSection() {
  return (
    <section className="relative min-h-[580px] overflow-hidden  py-24 lg:py-32 text-white">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/safety/section-1bg.png"
          alt="Zoiko Safety"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-blue-900/20 to-slate-900/90" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <ScrollReveal>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[52px] lg:leading-[60px] font-sans">
            Your safety is our priority on
            <br />
            every ride.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base font-normal leading-relaxed text-white/85 sm:text-lg sm:leading-8 font-sans">
            We&apos;ve built trust into every part of Zoiko—from driver verification and identity
            checks to live ride monitoring and 24/7 safety support.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#get-help"
              className="rounded-2xl bg-[#12B76A] px-8 py-4 text-base font-bold text-white shadow-[0px_12px_24px_0px_rgba(18,183,106,0.20)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-600 hover:shadow-xl font-sans"
            >
              Get Safety Help
            </a>
            <a
              href="#how-safety-works"
              className="rounded-2xl bg-white px-8 py-4 text-base font-bold text-brand-blue transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50 font-sans"
            >
              How Safety Works
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
