import Link from "next/link";
import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function HeroSection() {
  return (
    <section className="order-1 w-full bg-white py-8 lg:py-16">
      {/* Mobile: eyebrow label, forced line breaks, full-width stacked buttons, status disclaimer and airport link */}
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-6 px-6 sm:px-10 lg:hidden">
        <div className="flex w-full flex-col items-start gap-6">
          <span className="font-['Space_Grotesk'] text-sm font-semibold uppercase tracking-[1.4px] text-[#6b7280]">
            Where We Ride
          </span>
          <h1 className="font-['Space_Grotesk'] text-[32px] font-bold leading-[35.2px] text-[#1f2937]">
            Ride locally with a clear path from pickup to destination.
          </h1>
          <p className="font-['Inter'] text-[17px] leading-[28.9px] text-[#111827]">
            Start a local ride or check whether your pickup and destination
            are within a currently published service area. Ride options,
            price and live availability are confirmed in the ride flow.
          </p>
          <div className="flex w-full flex-col items-stretch gap-6">
            <Link
              href="/get-a-ride"
              className="text-center min-h-11 w-full rounded-lg bg-[#2563eb] p-6 font-['Space_Grotesk'] text-base font-semibold text-white transition-colors hover:bg-[#1d4ed8]"
            >
              Start a local ride
            </Link>
            <Link
              href="#coverage-checker"
              className="text-center min-h-11 w-full rounded-lg border-2 border-[#2563eb] p-6 font-['Space_Grotesk'] text-base font-semibold text-[#2563eb] transition-colors hover:bg-[#2563eb]/5"
            >
              Check coverage
            </Link>
          </div>
          <div className="w-full rounded-lg bg-[#f3f4f6] p-6 font-['Inter'] text-[15.2px] leading-[24.32px] text-[#111827]">
            <span className="font-bold">Published coverage is not a guarantee</span>{" "}
            of a vehicle, ETA, fare or fulfillment.
          </div>
          <Link
            href="/airports-served"
            className="flex items-center gap-2 font-['Inter'] text-[15.2px] font-medium text-[#2563eb]"
          >
            <Image
              src="/images/where-we-ride-ride-locally/airport-link-icon.svg"
              alt=""
              width={20}
              height={20}
              unoptimized
            />
            Going to or from an airport? View Airports
          </Link>
        </div>

        <div className="relative h-[250px] w-full shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-[#f3f4f6] to-[#f9fafb]">
          <Image
            src="/images/where-we-ride-ride-locally/happy-passengers-in-ride.jpg"
            alt="Happy passengers in a ride"
            fill
            className="object-cover"
            unoptimized
          />
        </div>
      </ScrollReveal>

      {/* Desktop: original side-by-side layout */}
      <ScrollReveal className="mx-auto hidden w-full max-w-[1440px] flex-row items-start gap-16 px-[140px] lg:flex">
        <div className="flex w-full flex-1 flex-col items-start gap-6">
          <h1 className="font-['Space_Grotesk'] text-[50px] font-bold leading-[55px] text-[#1f2937]">
            Ride locally with a clear path from pickup to destination.
          </h1>
          <p className="font-['Inter'] text-[17px] leading-[28.9px] text-[#111827]">
            Start a local ride or check whether your pickup and destination
            are within a currently published service area. Ride options,
            price and live availability are confirmed in the ride flow.
          </p>
          <div className="flex flex-wrap items-start gap-4 pt-2">
            <Link
              href="/get-a-ride"
              className="text-center min-h-11 rounded-lg bg-[#2563eb] px-12 py-[26px] font-['Space_Grotesk'] text-base font-semibold text-white transition-colors hover:bg-[#1d4ed8]"
            >
              Start a local ride
            </Link>
            <Link
              href="#coverage-checker"
              className="text-center min-h-11 rounded-lg border-2 border-[#2563eb] px-12 py-6 font-['Space_Grotesk'] text-base font-semibold text-[#2563eb] transition-colors hover:bg-[#2563eb]/5"
            >
              Check coverage
            </Link>
          </div>
        </div>

        <div className="relative h-[500px] w-auto flex-1 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-[#f3f4f6] to-[#f9fafb]">
          <Image
            src="/images/where-we-ride-ride-locally/happy-passengers-in-ride.jpg"
            alt="Happy passengers in a ride"
            fill
            className="object-cover"
            unoptimized
          />
        </div>
      </ScrollReveal>
    </section>
  );
}
