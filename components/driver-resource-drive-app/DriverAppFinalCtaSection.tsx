"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function DriverAppFinalCtaSection() {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden bg-[#0A1128] text-white">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/driver-resource-driver-app/Final CTA.png"
          alt="Zoiko Rides Drivers"
          fill
          className="object-cover object-center "
        />
        <div className="absolute inset-0 " />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="mx-auto max-w-3xl flex flex-col items-center text-center gap-8">
          <ScrollReveal className="flex flex-col items-center gap-4">
            <h2 className="text-3xl sm:text-5xl font-bold font-heading text-white leading-tight">
              Ready for your next step?
            </h2>
            <p className="text-slate-300 text-base sm:text-lg font-normal font-sans max-w-xl">
              Download the Driver app and start your driver journey with Zoiko Rides.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="#download-driver-app"
              className="min-w-48 px-8 py-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-lg font-semibold font-sans text-base transition-colors shadow-lg text-center"
            >
              Get the Driver app
            </Link>
            <Link
              href="/driver-requirements"
              className="min-w-48 px-8 py-3.5 bg-transparent hover:bg-white/10 text-white rounded-lg outline outline-2 outline-offset-[-2px] outline-white font-semibold font-sans text-base transition-colors text-center"
            >
              Explore Driver Resources
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
