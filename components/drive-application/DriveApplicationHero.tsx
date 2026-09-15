"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function DriveApplicationHero() {
  return (
    <section className="bg-gradient-to-r from-[#F8FAFC] via-[#F1F5F9]/60 to-[#F8FAFC] py-14 lg:py-20 overflow-hidden border-b border-stone-200/60">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          {/* Left Text */}
          <ScrollReveal className="flex-1 flex flex-col justify-start items-start gap-6">
            <h1 className="text-4xl sm:text-5xl font-bold font-heading leading-tight sm:leading-[55px] text-zinc-900">
              Apply to drive, with every step clearly explained.
            </h1>

            <p className="text-slate-600 text-base sm:text-lg font-normal font-sans leading-relaxed sm:leading-8 max-w-xl">
              Start or continue the source-governed driver application process. Requirements,
              verification steps, and availability can vary by approved market and policy.
              Submitting an application does not by itself mean you are eligible or ready to
              drive.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
              <Link
                href="#application-progress"
                className="w-full sm:w-auto text-center px-6 py-3.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-lg font-semibold font-sans text-base transition-colors shadow-sm"
              >
                Start Application
              </Link>
              <Link
                href="/driver-requirements"
                className="w-full sm:w-auto text-center px-6 py-3 bg-white hover:bg-slate-50 text-zinc-900 rounded-lg outline outline-2 outline-offset-[-2px] outline-stone-200 font-semibold font-sans text-base transition-colors"
              >
                Review Requirements
              </Link>
            </div>
          </ScrollReveal>

          {/* Right Image */}
          <ScrollReveal delay={0.1} className="flex-1 flex justify-center lg:justify-end w-full">
            <div className="relative w-full max-w-[540px] aspect-[540/400] rounded-3xl overflow-hidden shadow-[0px_20px_50px_0px_rgba(0,0,0,0.10)] bg-slate-50">
              <Image
                src="/images/drive-application/Driver smiling.png"
                alt="Zoiko Rides Driver Application Consultation"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 540px"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
