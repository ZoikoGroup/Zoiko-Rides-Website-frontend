"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function DriverAppHeroSection() {
  return (
    <section className="bg-white py-14 lg:py-20 overflow-hidden border-b border-stone-200/60">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          {/* Left Text */}
          <ScrollReveal className="flex-1 flex flex-col justify-start items-start gap-6">
            <h1 className="text-4xl sm:text-5xl font-bold font-heading leading-tight sm:leading-[60px] text-zinc-900">
              Driver app
            </h1>

            <p className="text-slate-600 text-base sm:text-lg font-normal font-sans leading-relaxed sm:leading-8 max-w-xl">
              Use the Driver app to move through the driver journey — from readiness and
              availability to ride offers, pickup and trip execution, earnings, payout status,
              safety and account review where those capabilities are enabled for you.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
              <Link
                href="#download-driver-app"
                className="w-full sm:w-auto text-center px-8 py-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-lg font-semibold font-sans text-base transition-colors shadow-sm"
              >
                Get the Driver app
              </Link>
              <Link
                href="#how-it-works"
                className="w-full sm:w-auto text-center px-8 py-3.5 bg-white hover:bg-slate-50 text-zinc-900 rounded-lg outline outline-2 outline-offset-[-2px] outline-stone-200 font-semibold font-sans text-base transition-colors"
              >
                See how it works
              </Link>
            </div>
          </ScrollReveal>

          {/* Right Hero Image */}
          <ScrollReveal delay={0.1} className="flex-1 flex justify-center lg:justify-end w-full">
            <div className="relative w-full max-w-[516px] aspect-[516/450] rounded-3xl overflow-hidden shadow-[0px_20px_50px_0px_rgba(0,0,0,0.10)] bg-slate-50">
              <Image
                src="/images/driver-resource-driver-app/Driver using the Zoiko Rides.png"
                alt="Driver using the Zoiko Rides App"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 516px"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
