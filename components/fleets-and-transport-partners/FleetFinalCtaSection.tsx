"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function FleetFinalCtaSection() {
  return (
    <section className="relative overflow-hidden bg-zinc-900 py-16 lg:py-24 text-white">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/fleets-and-transport-partners/Final CTA Section.png"
          alt="Ready to partner"
          fill
          className="object-cover object-center"
        />
        <div className="absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <ScrollReveal>
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-4xl leading-tight">
            Ready to partner with Zoiko Rides?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-zinc-300 sm:text-xm leading-relaxed">
            Check partnership availability in your operating market and start the approved
            onboarding experience. Qualified fleet operators bring their vehicles, drivers, and
            operations into the Zoiko network.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#qualify-market"
              className="rounded-2xl bg-brand-blue px-8 py-4 text-base font-bold text-white shadow-[0px_12px_24px_0px_rgba(36,93,255,0.15)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-600 hover:shadow-xl"
            >
              Start Fleet Onboarding
            </a>
            <Link
              href="/fleet-enquiries"
              className="rounded-2xl border-2 border-brand-blue bg-white px-8 py-4 text-base font-bold text-brand-blue transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50"
            >
              Talk to Partnerships
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
