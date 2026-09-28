"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#12131c] py-14 sm:py-[72px]">
      {/* Mobile: stacked layout with version badge, no desktop equivalent */}
      <ScrollReveal className="mx-auto flex w-full flex-col items-center gap-8 px-6 lg:hidden">
        <div className="flex w-full flex-col items-start gap-4">
          <span className="font-['Inter'] text-xs font-semibold uppercase tracking-[0.78px] text-[#8fa5ff]">
            Community Guidelines
          </span>

          <h1 className="font-['Space_Grotesk'] text-[32px] font-bold leading-[35.2px] tracking-[-0.32px] text-white">
            The standards everyone on Zoiko rides and drives by.
          </h1>

          <p className="max-w-[520px] font-['Inter'] text-[17px] leading-[26.35px] text-[#b7b9c8]">
            What&apos;s expected of riders, drivers, guests, fleets and
            business users — how reports get reviewed, how appeals work, and
            where urgent safety and everyday support each belong.
          </p>

          <div className="flex flex-col items-stretch gap-3.5 pt-3">
            <Link
              href="#guideline-principles"
              className="inline-flex items-center justify-center rounded-full bg-[#2457ff] px-6 py-3.5 font-['Inter'] text-sm font-semibold text-white"
            >
              Read the guidelines
            </Link>
            <Link
              href="/report-an-issue"
              className="inline-flex items-center justify-center rounded-full border border-white/35 px-6 py-3.5 font-['Inter'] text-sm font-semibold text-white"
            >
              Report an issue
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-2.5">
            <span className="font-['Inter'] text-[13px] text-[#c7c9d8]">
              Current version
            </span>
            <span className="font-mono text-[13px] text-white">—</span>
            <span className="font-['Inter'] text-[13px] text-[#c7c9d8]">
              · Effective date
            </span>
            <span className="font-mono text-[13px] text-white">—</span>
            <span className="font-['Inter'] text-[13px] text-[#c7c9d8]">·</span>
            <Link
              href="#version-history"
              className="font-['Inter'] text-[13px] text-[#8fa5ff] underline"
            >
              version history
            </Link>
          </div>
        </div>

        <div className="relative h-[260px] w-full overflow-hidden rounded-[20px] border border-[#2c2e3d] shadow-2xl">
          <img
            src="/images/community-guidelines/driver-using-navigation-app.jpg"
            alt="A driver using a navigation app inside a car"
            className="absolute left-[-29.12%] top-0 h-full w-[158.23%] max-w-none object-cover"
          />
        </div>
      </ScrollReveal>

      {/* Desktop: side-by-side layout */}
      <ScrollReveal className="mx-auto hidden w-full max-w-[1440px] flex-row items-center justify-between gap-14 px-10 lg:flex lg:px-[140px]">
        <div className="flex w-full max-w-[620px] flex-col items-start gap-4">
          <span className="font-['Inter'] text-xs font-semibold uppercase tracking-[0.78px] text-[#8fa5ff]">
            Community Guidelines
          </span>

          <h1 className="font-['Space_Grotesk'] text-4xl font-bold leading-tight text-white md:text-[50px] md:leading-[55px]">
            The standards everyone on Zoiko rides and drives by.
          </h1>

          <p className="max-w-[520px] font-['Inter'] text-[17px] leading-[26.35px] text-[#b7b9c8]">
            What&apos;s expected of riders, drivers, guests, fleets and
            business users — how reports get reviewed, how appeals work, and
            where urgent safety and everyday support each belong.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-3">
            <Link
              href="#guideline-principles"
              className="inline-flex items-center justify-center rounded-full bg-[#2457ff] px-6 py-3.5 font-['Inter'] text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1d47d6] active:translate-y-0"
            >
              Read the guidelines
            </Link>
            <Link
              href="/report-an-issue"
              className="inline-flex items-center justify-center rounded-full border border-white/35 px-6 py-3.5 font-['Inter'] text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10 active:translate-y-0"
            >
              Report an issue
            </Link>
          </div>
        </div>

        <div className="relative h-[440px] w-full max-w-[500px] flex-shrink-0 overflow-hidden rounded-[20px] border border-[#2c2e3d] shadow-2xl">
          <img
            src="/images/community-guidelines/driver-using-navigation-app.jpg"
            alt="A driver using a navigation app inside a car"
            className="absolute left-[-3.39%] top-0 h-full w-[126.34%] max-w-none object-cover"
          />
        </div>
      </ScrollReveal>
    </section>
  );
}
