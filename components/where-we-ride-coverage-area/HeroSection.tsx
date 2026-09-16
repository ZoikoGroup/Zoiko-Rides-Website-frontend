"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Mobile: dark gradient hero, no photo, with disclaimer callout */}
      <div className="relative w-full overflow-hidden bg-[linear-gradient(135deg,#1a1d29_0%,#2b2e3e_100%)] py-12 lg:hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-[34%] -top-[50%] h-[300px] w-[600px] rounded-full opacity-60"
          style={{
            background:
              "radial-gradient(circle, rgba(74,95,217,0.2) 0%, rgba(74,95,217,0) 70%)",
          }}
        />

        <ScrollReveal className="relative flex w-full flex-col items-start gap-6 px-6">
          <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-[1px] text-[#6b82ff]">
            Where We Ride / Coverage Area
          </span>

          <h1 className="font-['Space_Grotesk'] text-[36px] font-bold leading-[43.2px] text-white">
            See where Zoiko Rides is currently available.
          </h1>

          <p className="font-['Inter'] text-base leading-[28.8px] text-white/90">
            Explore approved public service areas and check whether a
            location falls within a published operating zone. Actual ride
            availability, service level, price and ETA are confirmed only
            through the applicable quote / booking flow.
          </p>

          <div className="w-full rounded-lg border-l-[3px] border-[#ff6b35] bg-white/10 p-6 backdrop-blur-[5px]">
            <p className="font-['Inter'] text-sm font-bold leading-[22.4px] text-white">
              📍 Coverage is based on approved public operating-area records.{" "}
              <span className="font-normal">
                We do not infer service from your IP address, browser
                language or marketing region.
              </span>
            </p>
          </div>

          <div className="flex w-full flex-col items-stretch gap-4 pt-1">
            <Link
              href="#coverage-checker"
              className="inline-flex items-center justify-center rounded-xl bg-[#4a5fd9] px-8 py-3.5 font-['Space_Grotesk'] text-sm font-semibold text-white"
            >
              Check a location
            </Link>
            <Link
              href="#published-areas"
              className="inline-flex items-center justify-center rounded-xl border-2 border-white px-8 py-3.5 font-['Space_Grotesk'] text-sm font-semibold text-white"
            >
              Explore published areas
            </Link>
            <Link
              href="/where-we-ride-launch-market"
              className="inline-flex items-center justify-center py-3 font-['Space_Grotesk'] text-sm font-semibold text-[#6b82ff]"
            >
              View launch market →
            </Link>
          </div>
        </ScrollReveal>
      </div>

      {/* Desktop: full-bleed background photo hero */}
      <div className="hidden lg:block lg:h-[561px]">
        <div className="relative h-full w-full">
          <Image
            src="/images/where-we-ride-coverage-area/city-street-with-zoiko-rides-vehicle.jpg"
            alt="A Zoiko Rides vehicle on a city street, representing current service coverage"
            fill
            priority
            unoptimized
            className="object-cover"
            sizes="100vw"
          />
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(258deg, rgba(18,19,28,0.32) 31%, rgba(18,19,28,0.05) 20%, rgba(18,19,28,0.15) 50%, rgba(18,19,28,0.85) 64%)",
            }}
          />

          <ScrollReveal className="absolute inset-0 flex flex-col items-start justify-center px-10 lg:px-[140px]">
            <div className="flex w-full max-w-[620px] flex-col items-start gap-6">
              <h1 className="font-['Space_Grotesk'] text-4xl font-bold leading-tight text-white md:text-[50px] md:leading-[60px]">
                See where Zoiko Rides is currently available.
              </h1>

              <p className="max-w-[560px] font-['Inter'] text-base leading-relaxed text-white/90 md:text-[16px] md:leading-[28.8px]">
                Explore approved public service areas and check whether a
                location falls within a published operating zone. Actual
                ride availability, service level, price and ETA are
                confirmed only
                <br />
                through the applicable quote / booking flow.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="#coverage-checker"
                  className="inline-flex items-center justify-center rounded-xl bg-[#4a5fd9] px-8 py-4 font-['Space_Grotesk'] text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3d4fc4] active:translate-y-0"
                >
                  Check a location
                </Link>
                <Link
                  href="#published-areas"
                  className="inline-flex items-center justify-center rounded-xl border-2 border-white px-8 py-3.5 font-['Space_Grotesk'] text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10 active:translate-y-0"
                >
                  Explore published areas
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
