"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function EmployeeTravelFinalCtaSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20">
      
      <ScrollReveal className="mx-auto flex w-full max-w-[1140px] flex-col items-center px-6 sm:px-10">

        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden rounded-3xl bg-zinc-900 px-6 py-16 text-center shadow-2xl sm:px-12 sm:py-20">
          {/* Background Graphic */}
          <div className="pointer-events-none absolute inset-0">
            <Image
              src="/images/business-employee-travel/Gradient (1).png"
              alt="Final CTA background"
              fill
              className="object-cover "
            />
            <div className="absolute inset-0 " />
          </div>

          <div className="relative z-10 flex max-w-[680px] flex-col items-center gap-4">
            <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-white sm:text-4xl md:text-4xl">
              Ready to talk about employee travel ?
            </h2>

            <p className="font-sans text-base font-normal text-gray-300 sm:text-xm">
              Tell us your organization&apos;s needs — existing customers get faster help through Support.
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/business-talk-to-sales"
                className="inline-flex items-center justify-center rounded-full bg-blue-600 px-8 py-3.5 font-['Space_Grotesk'] text-base font-semibold text-white shadow-lg shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0"
              >
                Talk to sales
              </Link>
              <Link
                href="/business-support"
                className="inline-flex items-center justify-center rounded-full border border-white/50 px-8 py-3.5 font-['Space_Grotesk'] text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 active:translate-y-0"
              >
                Go to Support
              </Link>
            </div>
          </div>
        </div>
            </ScrollReveal>
    </section>
  );
}
