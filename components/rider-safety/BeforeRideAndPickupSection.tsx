"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function BeforeRideAndPickupSection() {
  return (
    <section id="before-pickup" className="w-full bg-white py-20">
      
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center gap-12 px-6 sm:px-10 lg:px-16">

        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Left Column: Image */}
          <div className="relative h-[340px] sm:h-[410px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
            <Image
              src="/images/rider-safety/Rider checking ride details before pickup.png"
              alt="Rider checking ride details before pickup"
              fill
              className="object-cover object-center"
            />
          </div>

          {/* Right Column: Text & Banners */}
          <div className="flex flex-col items-start gap-4">
            <span className="font-['Space_Grotesk'] text-xs font-semibold tracking-wider text-blue-600 uppercase">
              BEFORE YOUR RIDE &amp; PICKUP
            </span>

            <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
              Safety starts with your accepted booking
            </h2>

            <p className="font-sans text-base font-normal leading-7 text-slate-600">
              Accessibility requirements can be prepared per booking, and structured capability matching — not a simple yes/no flag — is used where supported.
            </p>

            {/* Banner 1: At pickup */}
            <div className="w-full rounded-xl bg-indigo-50/80 p-5 shadow-sm border border-indigo-100/50">
              <p className="font-sans text-xs sm:text-sm text-gray-900 leading-relaxed">
                <span className="font-['Space_Grotesk'] font-bold text-gray-900">At pickup:</span>{" "}
                Always rely on the current assigned driver and vehicle identity shown in your live trip — never a static example. If your assignment changes, the old identity is never left showing as current.
              </p>
            </div>

            {/* Banner 2: If something doesn't match */}
            <div className="w-full rounded-xl bg-slate-100 p-5 shadow-sm border border-slate-200/60">
              <p className="font-sans text-xs sm:text-sm text-gray-900 leading-relaxed">
                <span className="font-['Space_Grotesk'] font-bold text-gray-900">If something doesn&apos;t match</span>{" "}
                what&apos;s shown in your live trip, use urgent safety guidance or Report an issue — we don&apos;t guess at police, cancellation or refund outcomes on this page.
              </p>
            </div>
          </div>
        </div>
            </ScrollReveal>
    </section>
  );
}
