import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function AboutFinalCtaSection() {
  return (
    <section className="bg-brand-navy text-white">
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <ScrollReveal>
          <h2 className="text-3xl font-bold sm:text-4xl">Ready to move?</h2>
          <p className="mt-4 text-white/70">
            Find the ride option available for your journey, or learn how to drive with Zoiko
            Rides.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/get-a-ride"
              className="rounded-full bg-brand-blue px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-blue/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-blue/40"
            >
              Get a ride
            </Link>
            <Link
              href="/start-driving"
              className="rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10"
            >
              Start driving
            </Link>
            <Link
              href="/locations"
              className="rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10"
            >
              Where we ride
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
