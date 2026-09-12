"use client";

import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const DRIVER_SAFETY_POINTS = [
  "Verified rider identity",
  "Real-time trip monitoring",
  "Driver support 24/7",
  "Clear incident protocols",
];

export function DriverSafetyMattersSection() {
  return (
    <section className="bg-zinc-50/70 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Image */}
          <ScrollReveal className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-[550px] overflow-hidden rounded-[20px] bg-zinc-200 shadow-md">
              <Image
                src="/images/safety/Background (14).png"
                alt="Driver safety"
                width={550}
                height={400}
                className="h-[360px] w-full rounded-[20px] object-cover sm:h-[400px]"
              />
            </div>
          </ScrollReveal>

          {/* Right Column: Content */}
          <ScrollReveal delay={0.15} className="lg:col-span-6">
            <div>
              <h2 className="text-3xl font-bold text-zinc-900 sm:text-4xl font-sans">
                Driver safety matters too
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600 font-sans">
                We protect drivers with identity verification for riders, trip monitoring, 24/7
                support, and clear incident protocols to ensure they feel safe on every trip.
              </p>

              <div className="mt-6 space-y-3">
                {DRIVER_SAFETY_POINTS.map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3 shadow-xs"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-emerald-600">
                      <Check className="h-3.5 w-3.5 stroke-[3]" />
                    </span>
                    <span className="text-xs font-medium text-zinc-800 font-sans">
                      {point}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  href="/driver-requirements"
                  className="inline-flex rounded-xl bg-brand-blue px-8 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-blue-600 hover:shadow-md font-sans"
                >
                  Learn More About Driver Safety
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
