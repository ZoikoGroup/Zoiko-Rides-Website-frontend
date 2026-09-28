import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function ScheduledRides() {
  return (
    <section className="w-full py-20 px-6 bg-white">
      <div className="w-full max-w-7xl mx-auto flex flex-col items-center gap-12">
        <ScrollReveal className="text-center max-w-3xl">
          <h2 className="text-slate-900 text-3xl md:text-4xl font-bold font-heading mb-4">Scheduled airport rides</h2>
          <p className="text-slate-500 text-base font-inter">
            Plan ahead with scheduled airport rides and optional flight tracking.
          </p>
        </ScrollReveal>

        <div className="flex flex-col gap-6 w-full">
          <ScrollReveal delay={0.1}>
            <div className="w-full p-6 md:p-8 bg-white rounded-xl border border-slate-200 flex flex-col md:flex-row items-center gap-8 hover:border-slate-300 transition-colors">
              <div className="w-full md:w-48 h-48 relative rounded-lg overflow-hidden shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/where-we-ride-airports/Rectangle 18 (1).png" alt="Schedule in Advance" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col flex-1 gap-4">
                <h3 className="text-slate-900 text-xl font-bold font-heading">Schedule in Advance</h3>
                <p className="text-slate-500 text-sm font-inter leading-relaxed max-w-3xl">
                  Book your airport ride in advance for guaranteed availability.
                </p>
                <Link href="/schedule-ride" className="text-brand-blue text-sm font-semibold font-inter hover:underline inline-flex items-center gap-1">
                  Schedule a ride
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="w-full p-6 md:p-8 bg-white rounded-xl border border-slate-200 flex flex-col md:flex-row-reverse items-center gap-8 hover:border-slate-300 transition-colors">
              <div className="w-full md:w-48 h-48 relative rounded-lg overflow-hidden shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/where-we-ride-airports/Rectangle 18.png" alt="Flight Information" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col flex-1 gap-4">
                <h3 className="text-slate-900 text-xl font-bold font-heading">Flight Information</h3>
                <p className="text-slate-500 text-sm font-inter leading-relaxed max-w-3xl">
                  Optionally connect your flight information for real-time ride coordination.
                </p>
                <Link href="/airport-rides" className="text-brand-blue text-sm font-semibold font-inter hover:underline inline-flex items-center gap-1">
                  Learn more
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div className="w-full p-6 md:p-8 bg-white rounded-xl border border-slate-200 flex flex-col md:flex-row items-center gap-8 hover:border-slate-300 transition-colors">
              <div className="w-full md:w-48 h-48 relative rounded-lg overflow-hidden shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/where-we-ride-airports/Rectangle 18 (2).png" alt="Smart Timing" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col flex-1 gap-4">
                <h3 className="text-slate-900 text-xl font-bold font-heading">Smart Timing</h3>
                <p className="text-slate-500 text-sm font-inter leading-relaxed max-w-3xl">
                  System optimizes pickup timing based on flight arrival or departure window.
                </p>
                <Link href="/how-it-works" className="text-brand-blue text-sm font-semibold font-inter hover:underline inline-flex items-center gap-1">
                  How it works
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
