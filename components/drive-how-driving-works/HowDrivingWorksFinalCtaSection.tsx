"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function HowDrivingWorksFinalCtaSection() {
  return (
    <section className="relative w-full overflow-hidden bg-zinc-950 py-20 sm:py-24 md:py-28">
      {/* Background Image Overlay */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/drive-how-driving-works/Complementary - Section 18_ Final CTA (1).png"
          alt="Ready to become a driver?"
          fill
          className="object-cover "
        />
        <div className="absolute inset-0 " />
      </div>

      
      <ScrollReveal className="relative mx-auto flex w-full max-w-[1160px] flex-col items-center gap-8 px-6 text-center sm:px-10 lg:px-16">

        <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
          Ready to become a driver?
        </h2>

        <p className="max-w-[600px] font-sans text-base leading-relaxed text-slate-200 sm:text-lg">
          Check your market&apos;s requirements and start your application today.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/drive-application"
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-8 py-4 font-sans text-base font-semibold text-white shadow-lg shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0"
          >
            Start your application
          </Link>
          <Link
            href="/driver-requirements"
            className="inline-flex items-center justify-center rounded-lg border-2 border-white bg-transparent px-8 py-3.5 font-sans text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10 active:translate-y-0"
          >
            Check requirements
          </Link>
        </div>
            </ScrollReveal>
    </section>
  );
}
