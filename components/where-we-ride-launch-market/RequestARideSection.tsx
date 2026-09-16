import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function RequestARideSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <ScrollReveal>
          <h2 className="text-center text-3xl font-bold text-brand-navy sm:text-4xl">
            Request a ride
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left image */}
          <ScrollReveal delay={0.1} className="relative h-96 w-full overflow-hidden rounded-2xl shadow-lg">
            <Image
              src="/images/where-we-ride-launch-market/Woman entering Zoiko vehicle.png"
              alt="Woman entering Zoiko vehicle"
              fill
              className="object-cover"
            />
          </ScrollReveal>

          {/* Right content */}
          <ScrollReveal delay={0.2}>
            <h3 className="text-2xl font-semibold text-brand-navy">
              Real-time availability
            </h3>
            <p className="mt-4 text-brand-navy/60 leading-7">
              Open the app to see current ride availability in your area. If a
              ride is available when you request, you&apos;ll be matched with a
              driver immediately.
            </p>

            {/* Green note card */}
            <div className="mt-8 rounded-lg border-l-4 border-emerald-500 bg-white p-6 shadow-sm">
              <p className="font-medium text-brand-navy">
                Availability may vary
              </p>
              <p className="mt-1 text-sm text-brand-navy/60">
                Ride availability depends on zone, time, service type, and
                driver supply in your area right now.
              </p>
            </div>

            <Link
              href="/get-a-ride"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-brand-blue px-8 py-4 text-base font-semibold text-white shadow-sm shadow-brand-blue/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-blue/40"
            >
              Check Availability
              <ArrowRight className="h-4 w-4" />
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
