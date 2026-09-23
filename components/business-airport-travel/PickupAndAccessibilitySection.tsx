"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function PickupAndAccessibilitySection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20 md:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col gap-12 px-6 sm:px-10 lg:px-16">
        {/* Top Split: Image on Left, Text on Right */}
        <div className="flex w-full flex-col items-center justify-between gap-10 lg:flex-row lg:gap-14">
          <div className="relative h-72 w-full max-w-[500px] flex-1 overflow-hidden rounded-2xl shadow-md sm:h-84 lg:h-96">
            <Image
              src="/images/business-airport-travel/Traveler at airport pickup point.png"
              alt="Traveler at airport pickup point"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 500px"
            />
          </div>

          <div className="flex flex-1 flex-col items-start gap-4">
            <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-blue-600">
              PICKUP &amp; ACCESSIBILITY
            </span>

            <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
              Current instructions, shown only when source-backed
            </h2>

            <p className="max-w-[560px] font-sans text-base font-normal leading-relaxed text-slate-600 sm:text-lg">
              Terminal, zone and meeting point appear only when supplied by an approved, effective-dated source.
            </p>
          </div>
        </div>

        {/* Bottom Split: 2 Feature Cards */}
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2">
          {/* Card 1 */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:border-slate-300 hover:shadow-md sm:p-8">
            <div className="flex flex-col gap-2.5">
              <h3 className="font-['Space_Grotesk'] text-lg font-bold text-gray-900 sm:text-xl">
                Airport pickup
              </h3>
              <p className="font-sans text-sm leading-relaxed text-slate-600 sm:text-base">
                Pickup instructions are version- and currentness-aware — never invented landmarks, curb rules or meet-and-greet promises.
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/airport-rides"
                className="inline-flex items-center justify-center rounded-full border border-gray-900 px-6 py-2.5 font-['Space_Grotesk'] text-sm font-semibold text-gray-900 transition-all duration-200 hover:bg-gray-900 hover:text-white"
              >
                Open pickup guide
              </Link>
            </div>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:border-slate-300 hover:shadow-md sm:p-8">
            <div className="flex flex-col gap-2.5">
              <h3 className="font-['Space_Grotesk'] text-lg font-bold text-gray-900 sm:text-xl">
                Accessibility
              </h3>
              <p className="font-sans text-sm leading-relaxed text-slate-600 sm:text-base">
                Structured around functional and capability requirements — not a diagnosis field. Shown next to pickup, not buried in settings.
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/compare-ride-options"
                className="inline-flex items-center justify-center rounded-full border border-gray-900 px-6 py-2.5 font-['Space_Grotesk'] text-sm font-semibold text-gray-900 transition-all duration-200 hover:bg-gray-900 hover:text-white"
              >
                Add accessibility requirements
              </Link>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
