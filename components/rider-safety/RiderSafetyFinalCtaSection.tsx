"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function RiderSafetyFinalCtaSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20">
      
      <ScrollReveal className="mx-auto flex w-full max-w-[1080px] flex-col items-center px-6 sm:px-10">

        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden rounded-3xl border-2 border-blue-600 bg-slate-900 px-6 py-14 text-center shadow-2xl sm:px-12 sm:py-16">
          {/* Background Image */}
          <div className="pointer-events-none absolute inset-0">
            <Image
              src="/images/rider-safety/Background+Border.png"
              alt="Safety CTA background"
              fill
              className="object-cover "
            />
            <div className="absolute inset-0 " />
          </div>

          <div className="relative z-10 flex max-w-[670px] flex-col items-center gap-4">
            <h2 className="font-['Space_Grotesk'] text-2xl font-bold text-white sm:text-3xl md:text-3xl">
              Urgent right now, or a non-emergency issue?
            </h2>

            <p className="font-sans text-sm sm:text-base font-normal text-slate-300">
              Choose the path that matches your situation — both are always available from here.
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="#states"
                className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3.5 font-sans text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0"
              >
                Urgent safety guidance
              </Link>
              <Link
                href="/report-an-issue"
                className="inline-flex items-center justify-center rounded-full border border-white/40 px-6 py-3.5 font-sans text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 active:translate-y-0"
              >
                Report an issue
              </Link>
            </div>
          </div>
        </div>
            </ScrollReveal>
    </section>
  );
}
