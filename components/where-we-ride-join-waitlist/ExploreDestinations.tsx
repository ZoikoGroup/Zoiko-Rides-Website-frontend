import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function ExploreDestinations() {
  return (
    <section className="w-full py-20 px-6 bg-white">
      <div className="w-full max-w-7xl mx-auto flex flex-col items-center gap-12">
        <ScrollReveal className="text-center max-w-3xl">
          <h2 className="text-[#12131C] text-3xl md:text-4xl font-bold font-['Space_Grotesk'] mb-4">
            Explore other Where We Ride destinations
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full">
          {/* Row 1: Launch Market (2/3 width = 8 cols) */}
          <ScrollReveal delay={0.1} className="md:col-span-8">
            <Link href="/where-we-ride/launch-market" className="block h-[260px] rounded-2xl overflow-hidden group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/where-we-ride-airports/grid-5.png"
                alt="Launch Market"
                className="w-full h-full object-cover object-left-bottom group-hover:scale-105 transition-transform duration-500"
              />
            </Link>
          </ScrollReveal>

          {/* Row 1: Coverage Area (1/3 width = 4 cols) */}
          <ScrollReveal delay={0.2} className="md:col-span-4">
            <Link href="/where-we-ride/coverage-area" className="block h-[260px] rounded-2xl overflow-hidden group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/where-we-ride-airports/grid-6.png"
                alt="Coverage Area"
                className="w-full h-full object-cover object-left-bottom group-hover:scale-105 transition-transform duration-500"
              />
            </Link>
          </ScrollReveal>

          {/* Row 2: Airports (1/3 width = 4 cols) */}
          <ScrollReveal delay={0.3} className="md:col-span-4">
            <Link href="/where-we-ride/airports" className="block h-[260px] rounded-2xl overflow-hidden group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/where-we-ride-airports/grid-3.png"
                alt="Airports"
                className="w-full h-full object-cover object-left-bottom group-hover:scale-105 transition-transform duration-500"
              />
            </Link>
          </ScrollReveal>

          {/* Row 2: Ride Locally (1/3 width = 4 cols) */}
          <ScrollReveal delay={0.4} className="md:col-span-4">
            <Link href="/where-we-ride/ride-locally" className="block h-[260px] rounded-2xl overflow-hidden group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/where-we-ride-airports/grid-1.png"
                alt="Ride Locally"
                className="w-full h-full object-cover object-left-bottom group-hover:scale-105 transition-transform duration-500"
              />
            </Link>
          </ScrollReveal>

          {/* Row 2: Drive Locally (1/3 width = 4 cols) */}
          <ScrollReveal delay={0.5} className="md:col-span-4">
            <Link href="/where-we-ride/drive-locally" className="block h-[260px] rounded-2xl overflow-hidden group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/where-we-ride-airports/grid-2.png"
                alt="Drive Locally"
                className="w-full h-full object-cover object-left-bottom group-hover:scale-105 transition-transform duration-500"
              />
            </Link>
          </ScrollReveal>

          {/* Row 3: Join Waitlist (1/3 width = 4 cols) */}
          <ScrollReveal delay={0.6} className="md:col-span-4">
            <Link href="/where-we-ride/join-waitlist" className="block h-[260px] rounded-2xl overflow-hidden group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/where-we-ride-airports/grid-4.png"
                alt="Join Waitlist"
                className="w-full h-full object-cover object-left-bottom group-hover:scale-105 transition-transform duration-500"
              />
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
