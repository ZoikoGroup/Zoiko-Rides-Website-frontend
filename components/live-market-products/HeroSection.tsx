import Image from "next/image";
import Link from "next/link";
import { Info } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#0C1424] py-14 lg:py-20 text-white">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column */}
          <ScrollReveal className="flex flex-col items-start gap-4 lg:col-span-7">
            <span className="font-heading text-xs font-semibold uppercase tracking-wider text-yellow-500">
              RIDE / RIDE OPTIONS
            </span>

            <h1 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-[48px] lg:leading-[52px]">
              Ride options in
              <br />
              Riverside Metro
            </h1>

            <div className="h-1 w-24 bg-yellow-500" />

            <p className="max-w-lg font-sans text-base leading-relaxed text-slate-300">
              These are the ride product families enabled for this market. Actual
              availability, pickup timing and price always depend on your
              specific trip and current supply — see Compare ride options for
              that.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/compare-ride-options"
                className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3.5 font-sans text-base font-bold text-white shadow-sm transition hover:bg-blue-700"
              >
                Compare ride options
              </Link>
              <Link
                href="/get-a-ride"
                className="inline-flex items-center justify-center rounded-full outline outline-1 outline-white/50 px-6 py-3.5 font-sans text-base font-bold text-white transition hover:bg-white/10"
              >
                Get a ride
              </Link>
            </div>

            {/* Disclaimer strip */}
            <div className="mt-4 flex items-start gap-3 border-t border-gray-800 pt-4">
              <Info className="mt-0.5 size-4 shrink-0 text-gray-400" />
              <p className="font-sans text-sm leading-relaxed text-gray-400">
                &ldquo;Live&rdquo; here means market-enabled, not a vehicle
                available right now. This page never shows price, ETA or driver
                counts.
              </p>
            </div>
          </ScrollReveal>

          {/* Right Column / Hero Image */}
          <ScrollReveal delay={0.15} className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[558px] overflow-hidden rounded-[20px] shadow-2xl">
              <Image
                src="/images/live-market-products/Rectangle 13.png"
                alt="Zoiko Rides vehicle fleet in Riverside Metro"
                width={558}
                height={418}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
