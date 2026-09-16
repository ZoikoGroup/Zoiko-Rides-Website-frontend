import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function WhereWeRideGrid() {
  return (
    <section className="w-full py-20 px-6 bg-white">
      <div className="w-full max-w-7xl mx-auto flex flex-col items-center gap-12">
        <ScrollReveal className="text-center max-w-3xl">
          <h2 className="text-[#12131C] text-3xl md:text-4xl font-bold font-['Space_Grotesk'] mb-4">
            Where We Ride
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full">
          {/* Row 1: Launch Market (50% / col-span-6) */}
          <ScrollReveal delay={0.1} className="md:col-span-6">
            <Link href="/where-we-ride/launch-market" className="block h-[260px] rounded-2xl overflow-hidden relative group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/where-we-ride-airports/grid-5.png"
                alt="Launch Market"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                <p className="text-white/80 text-sm font-medium font-['Inter'] mb-1">Where We Ride</p>
                <h3 className="text-white text-2xl font-bold font-['Space_Grotesk']">Launch Market</h3>
              </div>
              <div className="absolute top-4 right-4 px-3.5 py-1 bg-[#4A5FD9] rounded-full">
                <span className="text-white text-xs font-semibold font-['Inter']">Current</span>
              </div>
            </Link>
          </ScrollReveal>

          {/* Row 1: Coverage Area (50% / col-span-6) */}
          <ScrollReveal delay={0.2} className="md:col-span-6">
            <Link href="/where-we-ride/coverage-area" className="block h-[260px] rounded-2xl overflow-hidden relative group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/where-we-ride-airports/grid-6.png"
                alt="Coverage Area"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                <p className="text-white/80 text-sm font-medium font-['Inter'] mb-1">Where We Ride</p>
                <h3 className="text-white text-2xl font-bold font-['Space_Grotesk']">Coverage Area</h3>
              </div>
            </Link>
          </ScrollReveal>

          {/* Row 2: Airports (33.33% / col-span-4) */}
          <ScrollReveal delay={0.3} className="md:col-span-4">
            <Link href="/where-we-ride/airports" className="block h-[260px] rounded-2xl overflow-hidden relative group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/where-we-ride-airports/grid-3.png"
                alt="Airports"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                <p className="text-white/80 text-sm font-medium font-['Inter'] mb-1">Where We Ride</p>
                <h3 className="text-white text-2xl font-bold font-['Space_Grotesk']">Airports</h3>
              </div>
            </Link>
          </ScrollReveal>

          {/* Row 2: Ride Locally (33.33% / col-span-4) */}
          <ScrollReveal delay={0.4} className="md:col-span-4">
            <Link href="/where-we-ride/ride-locally" className="block h-[260px] rounded-2xl overflow-hidden relative group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/where-we-ride-airports/grid-1.png"
                alt="Ride Locally"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                <p className="text-white/80 text-sm font-medium font-['Inter'] mb-1">Where We Ride</p>
                <h3 className="text-white text-2xl font-bold font-['Space_Grotesk']">Ride Locally</h3>
              </div>
            </Link>
          </ScrollReveal>

          {/* Row 2: Drive Locally (33.33% / col-span-4) */}
          <ScrollReveal delay={0.5} className="md:col-span-4">
            <Link href="/where-we-ride/drive-locally" className="block h-[260px] rounded-2xl overflow-hidden relative group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/where-we-ride-airports/grid-2.png"
                alt="Drive Locally"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                <p className="text-white/80 text-sm font-medium font-['Inter'] mb-1">Where We Ride</p>
                <h3 className="text-white text-2xl font-bold font-['Space_Grotesk']">Drive Locally</h3>
              </div>
            </Link>
          </ScrollReveal>

          {/* Row 3: Join Waitlist (33.33% / col-span-4) */}
          <ScrollReveal delay={0.6} className="md:col-span-4">
            <Link href="/where-we-ride/join-waitlist" className="block h-[260px] rounded-2xl overflow-hidden relative group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/where-we-ride-airports/grid-4.png"
                alt="Join Waitlist"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                <p className="text-white/80 text-sm font-medium font-['Inter'] mb-1">Where We Ride</p>
                <h3 className="text-white text-2xl font-bold font-['Space_Grotesk']">Join Waitlist</h3>
              </div>
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
