import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function OperatingCoverageSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left */}
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-brand-navy sm:text-4xl">
              Operating coverage
            </h2>
            <p className="mt-6 text-brand-navy/60 leading-7">
              Service is available in approved operating zones within the launch
              market. Coverage and availability vary by time, service type, and
              supply dynamics.
            </p>

            {/* Info box */}
            <div className="mt-8 rounded-lg border-l-4 border-brand-blue bg-brand-navy/5 p-4">
              <p className="font-medium text-brand-navy">Selected Areas</p>
              <p className="mt-1 text-sm text-brand-navy/60">
                Service available in specific zones
              </p>
            </div>

            <Link
              href="/locations"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-blue px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-brand-blue/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-blue/40"
            >
              View Coverage Area
              <ArrowRight className="h-4 w-4" />
            </Link>
          </ScrollReveal>

          {/* Right — map image */}
          <ScrollReveal delay={0.15} className="relative h-96 w-full overflow-hidden rounded-2xl shadow-xl">
            <Image
              src="/images/where-we-ride-launch-market/SVG (1).png"
              alt="Coverage map"
              fill
              className="object-cover"
            />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
