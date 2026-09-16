import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function HeroSection() {
  return (
    <section className="relative isolate min-h-[600px]  text-white overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/where-we-ride-launch-market/Hero Section (4).png"
          alt=""
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left column */}
          <ScrollReveal>
            
            <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl lg:text-[56px] lg:leading-[1.1]">
              Ride in new
              <br />
              markets.
            </h1>
            <p className="mt-6 max-w-lg text-white/70 text-lg leading-7">
              See current launch-market availability, operating-area guidance,
              rider and driver access, and source-current next steps.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/get-a-ride"
                className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-blue/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-blue/40"
              >
                Check Ride Availability
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/start-driving"
                className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-8 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/15"
              >
                Drive Locally
              </Link>
            </div>
          </ScrollReveal>

          {/* Right column — market status card */}
          <ScrollReveal delay={0.15} className="flex justify-end">
            <div className="relative w-full max-w-xs rounded-2xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-md">
              <div className="absolute inset-0 rounded-2xl bg-white/[0.02]" />
              <div className="relative">
                {/* Badge */}
                <span className="inline-block rounded-full bg-brand-blue px-3 py-1 text-xs font-medium text-white">
                  LAUNCH
                </span>

                {/* Status */}
                <div className="mt-8">
                  <p className="text-sm text-white/60">Market Status</p>
                  <p className="mt-0.5 text-xl font-bold text-white">
                    Generally Available
                  </p>
                </div>

                {/* Divider */}
                <div className="mt-6 border-t border-white/10 pt-6 flex gap-8">
                  <div>
                    <p className="text-xs text-brand-blue/80">Effective From</p>
                    <p className="mt-0.5 text-sm font-bold text-white">
                      Jan 15, 2024
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-brand-blue/80">Last Reviewed</p>
                    <p className="mt-0.5 text-sm font-bold text-white">
                      Sep 10, 2026
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}