"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function BlogHeroSection() {
  return (
    <section className="w-full bg-white py-14 sm:py-16 lg:py-20 border-b border-stone-100">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal className="max-w-2xl">
          <p className="font-heading text-xs font-semibold uppercase tracking-widest text-brand-blue">
            Zoiko Rides Blog
          </p>
          <h1 className="mt-3 text-4xl font-bold leading-[1.15] tracking-tight text-brand-navy sm:text-5xl">
            Ideas and guides on modern mobility
          </h1>
          <p className="mt-5 text-base leading-7 text-brand-navy/60">
            Practical guides on ride-hailing, advance scheduling, airport transfers, and driver
            opportunities — written to help riders and drivers get more out of every journey.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
