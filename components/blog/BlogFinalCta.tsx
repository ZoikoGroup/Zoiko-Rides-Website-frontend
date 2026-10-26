"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function BlogFinalCta() {
  return (
    <section className="w-full bg-brand-navy py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal className="mx-auto flex max-w-3xl flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
              Ready to ride with Zoiko?
            </h2>
            <p className="mt-2 max-w-md text-sm text-white/60">
              Book a ride now, schedule one in advance, or explore airport transfers.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              href="/get-a-ride"
              className="rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-blue/40"
            >
              Get a ride
            </Link>
            <Link
              href="/schedule-ride"
              className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-brand-navy"
            >
              Schedule a ride
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
