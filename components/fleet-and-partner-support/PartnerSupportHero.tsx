"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function PartnerSupportHero() {
  return (
    <section className="bg-gradient-to-r from-[#F8FAFC] via-[#F1F5F9]/60 to-[#F8FAFC] py-14 lg:py-20 overflow-hidden border-b border-stone-200/60">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          {/* Left Text */}
          <ScrollReveal className="flex-1 flex flex-col justify-start items-start gap-6">
            <h1 className="text-4xl sm:text-5xl font-bold font-heading leading-tight sm:leading-[61.6px] text-zinc-900">
              Support for your fleet or transport partnership.
            </h1>

            <p className="text-slate-600 text-base sm:text-lg font-normal font-sans leading-relaxed sm:leading-8 max-w-xl">
              Find the right path for operational, technical, access, compliance, settlement,
              quality or other existing-partner support. If you are exploring a new partnership, use{" "}
              Enquiries. Urgent safety issues
              use the dedicated safety path.
            </p>
          </ScrollReveal>

          {/* Right Hero Image */}
          <ScrollReveal delay={0.1} className="flex-1 flex justify-center lg:justify-end w-full">
            <div className="relative w-full max-w-[532px] aspect-[532/408] rounded-[32px] overflow-hidden ">
              <Image
                src="/images/fleet-and-partner-support/Overlay+Shadow.png"
                alt="Zoiko Rides Fleet & Transport Partnership"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 532px"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
