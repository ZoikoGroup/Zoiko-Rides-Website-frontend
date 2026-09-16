import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function AirportSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left image */}
          <ScrollReveal delay={0.1} className="relative h-96 w-full overflow-hidden rounded-2xl">
            <Image
              src="/images/where-we-ride-launch-market/Airport pickup lane with travelers.png"
              alt="Airport pickup lane with travelers"
              fill
              className="object-cover"
            />
          </ScrollReveal>

          {/* Right content */}
          <ScrollReveal>
            <span className="inline-block rounded-full bg-brand-blue px-4 py-1.5 text-sm font-medium text-white">
              Airport Service
            </span>
            <h2 className="mt-6 text-3xl font-bold text-brand-navy sm:text-4xl">
              Airport pickups &amp; dropoffs
            </h2>
            <p className="mt-6 text-brand-navy/60 leading-7">
              Airport service availability is separately governed and may differ
              from general market availability. Check which airports we serve
              and current pickup/dropoff procedures.
            </p>
            <Link
              href="/airports-served"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-brand-blue px-8 py-3 text-sm font-semibold text-white shadow-sm shadow-brand-blue/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-blue/40"
            >
              Airports
              <ArrowRight className="h-4 w-4" />
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
