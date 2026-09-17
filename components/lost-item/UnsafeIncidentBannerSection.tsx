"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function UnsafeIncidentBannerSection() {
  return (
    <section className="w-full bg-white py-6 sm:py-8">
      <ScrollReveal className="mx-auto w-full max-w-[1360px] px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col items-center justify-between gap-5 rounded-2xl border border-orange-200 bg-orange-50 p-5 shadow-xs sm:p-6 lg:flex-row lg:gap-6">
          {/* Left: Icon & Text */}
          <div className="flex flex-1 flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white shadow-2xs">
              <div className="relative h-6 w-6">
                <Image
                  src="/images/lost-item/SVG (11).svg"
                  alt="Safety Alert"
                  fill
                  className="object-contain"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <h3 className="font-['Space_Grotesk'] text-base font-bold text-zinc-900 sm:text-lg">
                This isn&apos;t just about property — I feel unsafe
              </h3>
              <p className="font-['Inter'] text-sm font-normal leading-relaxed text-gray-600">
                If your situation involves a threat, coercion, or you feel unsafe in any way, stop here and use Urgent Safety. Don&apos;t try to arrange your own recovery or meetup.
              </p>
            </div>
          </div>

          {/* Right: Urgent Safety Button */}
          <div className="shrink-0">
            <Link
              href="/safety/rider-safety"
              className="inline-flex items-center gap-2 rounded-full border-2 border-orange-500 bg-white px-6 py-3 font-['Inter'] text-base font-bold text-zinc-900 shadow-xs transition-all duration-200 hover:bg-orange-500 hover:text-white active:scale-95"
            >
              <span className="h-2 w-2 rounded-full bg-orange-500 transition-colors group-hover:bg-white" />
              <span>Urgent Safety</span>
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
