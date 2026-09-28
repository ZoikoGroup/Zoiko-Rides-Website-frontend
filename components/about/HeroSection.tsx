import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function HeroSection() {
  return (
    <section className="bg-surface-muted">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <ScrollReveal className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="font-heading text-xs font-semibold uppercase tracking-widest text-brand-blue">
              About Zoiko Rides
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-tight text-brand-navy sm:text-5xl">
              Building mobility people can count on.
            </h1>
            <p className="mt-6 max-w-xl text-brand-navy/60">
              Zoiko Rides is a ride-hailing and mobility platform that connects riders with
              available drivers and transport partners in supported markets. We&apos;re building
              a more dependable way to access everyday, scheduled and airport journeys — with
              clearer rules, stronger operational accountability and local-market governance
              designed into the platform.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/get-a-ride"
                className="rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-brand-blue/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-blue/40"
              >
                Get a ride
              </Link>
              <Link
                href="/locations"
                className="rounded-full border border-brand-navy/20 px-6 py-3 text-sm font-semibold text-brand-navy transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue hover:text-brand-blue"
              >
                Where we ride
              </Link>
            </div>
          </div>

          <div className="relative h-72 w-full overflow-hidden rounded-3xl sm:h-96">
            <Image src="/images/about/hero.png" alt="" fill className="object-cover" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
