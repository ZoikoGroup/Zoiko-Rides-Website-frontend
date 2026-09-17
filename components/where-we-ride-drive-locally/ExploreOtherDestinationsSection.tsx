"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function ExploreOtherDestinationsSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] sm:text-4xl">
              Explore other Where We Ride destinations
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-12 flex flex-col gap-4">
          {/* Row 1: Launch Market (wide) + Coverage Area (narrower) */}
          <ScrollReveal delay={0.06} className="grid grid-cols-1 sm:grid-cols-5 gap-4">
            {/* Launch Market — 3/5 columns */}
            <Link href="/where-we-ride-launch-market" className="group sm:col-span-3 block">
              <div className="relative h-64 overflow-hidden rounded-xl shadow-md">
                <Image
                  src="/images/where-we-ride-drive-locally/Background.png"
                  alt="Launch Market"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-zinc-900/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <p className="text-sm text-white/70 font-['Inter']">Where We Ride</p>
                  <p className="mt-0.5 text-2xl font-bold text-white font-['Space_Grotesk']">Launch Market</p>
                </div>
              </div>
            </Link>

            {/* Coverage Area — 2/5 columns */}
            <Link href="/where-we-ride-coverage-area" className="group sm:col-span-2 block">
              <div className="relative h-64 overflow-hidden rounded-xl shadow-md">
                <Image
                  src="/images/where-we-ride-drive-locally/Background (1).png"
                  alt="Coverage Area"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-zinc-900/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <p className="text-sm text-white/70 font-['Inter']">Where We Ride</p>
                  <p className="mt-0.5 text-2xl font-bold text-white font-['Space_Grotesk']">Coverage Area</p>
                </div>
              </div>
            </Link>
          </ScrollReveal>

          {/* Row 2: Airports + Ride Locally + Drive Locally (equal thirds) */}
          <ScrollReveal delay={0.12} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link href="/airports-served" className="group block">
              <div className="relative h-64 overflow-hidden rounded-xl shadow-md">
                <Image
                  src="/images/where-we-ride-drive-locally/Background (2).png"
                  alt="Airports"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-zinc-900/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <p className="text-sm text-white/70 font-['Inter']">Where We Ride</p>
                  <p className="mt-0.5 text-2xl font-bold text-white font-['Space_Grotesk']">Airports</p>
                </div>
              </div>
            </Link>

            <Link href="/get-a-ride" className="group block">
              <div className="relative h-64 overflow-hidden rounded-xl shadow-md">
                <Image
                  src="/images/where-we-ride-drive-locally/Background (3).png"
                  alt="Ride Locally"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-zinc-900/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <p className="text-sm text-white/70 font-['Inter']">Where We Ride</p>
                  <p className="mt-0.5 text-2xl font-bold text-white font-['Space_Grotesk']">Ride Locally</p>
                </div>
              </div>
            </Link>

            <Link href="/where-we-ride-drive-locally" className="group block">
              <div className="relative h-64 overflow-hidden rounded-xl shadow-md ring-2 ring-indigo-500 ring-offset-2">
                <Image
                  src="/images/where-we-ride-drive-locally/Background (4).png"
                  alt="Drive Locally"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-zinc-900/20 to-transparent" />
                <span className="absolute right-4 top-4 rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white font-['Inter']">
                  Current
                </span>
                <div className="absolute bottom-0 left-0 p-6">
                  <p className="text-sm text-white/70 font-['Inter']">Where We Ride</p>
                  <p className="mt-0.5 text-2xl font-bold text-white font-['Space_Grotesk']">Drive Locally</p>
                </div>
              </div>
            </Link>
          </ScrollReveal>

          {/* Row 3: Join Waitlist — single card, left-aligned at 1/3 width */}
          <ScrollReveal delay={0.18} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link href="/where-we-ride/join-waitlist" className="group block">
              <div className="relative h-64 overflow-hidden rounded-xl shadow-md">
                <Image
                  src="/images/where-we-ride-drive-locally/Background (5).png"
                  alt="Join Waitlist"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-zinc-900/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <p className="text-sm text-white/70 font-['Inter']">Where We Ride</p>
                  <p className="mt-0.5 text-2xl font-bold text-white font-['Space_Grotesk']">Join Waitlist</p>
                </div>
              </div>
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
