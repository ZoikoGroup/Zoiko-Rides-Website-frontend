"use client";

import Image from "next/image";
import Link from "next/link";
import { Shield } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function ContactHeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-zinc-900 py-16 sm:py-20 lg:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center justify-between gap-12 px-6 sm:px-10 lg:flex-row lg:gap-14 lg:px-16">
        {/* Left Column: Text and Actions */}
        <div className="flex flex-1 flex-col items-start gap-6">
          <span className="font-['Inter'] text-xs font-semibold uppercase tracking-wider text-indigo-300">
            Contact
          </span>

          <div className="flex flex-col gap-3.5">
            <h1 className="max-w-[560px] font-['Space_Grotesk'] text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-[48px] lg:leading-[1.12]">
              Find the right way to get help
            </h1>
            <p className="max-w-[480px] font-['Inter'] text-base font-normal leading-7 text-neutral-300">
              Most questions are answered faster through a specialist path. Use those first — this page helps you find the right one, or reach us directly when nothing else fits.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Link
              href="#fast-paths"
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-7 py-3.5 font-['Inter'] text-base font-semibold text-white shadow-lg shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0"
            >
              Choose a support path
            </Link>
            <Link
              href="/safety/rider-safety"
              className="inline-flex items-center justify-center rounded-full border border-white/30 bg-transparent px-7 py-3.5 font-['Inter'] text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 active:translate-y-0"
            >
              Urgent safety
            </Link>
          </div>

          {/* Security Notice Pill Box */}
          <div className="mt-2 flex max-w-[480px] items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-xs">
            <Shield className="mt-0.5 h-4 w-4 shrink-0 text-indigo-300" />
            <p className="font-['Inter'] text-xs font-normal leading-5 text-slate-300">
              We&apos;ll only ever ask for what&apos;s needed to help — never passwords, one-time codes, or full card details.
            </p>
          </div>
        </div>

        {/* Right Column: Hero Image */}
        <div className="relative h-80 w-full max-w-[520px] flex-1 overflow-hidden rounded-[20px] shadow-2xl sm:h-96 lg:h-[420px]">
          <Image
            src="/images/contact/A support specialist.png"
            alt="Zoiko Rides Support Specialists"
            fill
            className="object-cover object-center"
            priority
            sizes="(max-width: 1024px) 100vw, 520px"
          />
        </div>
      </ScrollReveal>
    </section>
  );
}
