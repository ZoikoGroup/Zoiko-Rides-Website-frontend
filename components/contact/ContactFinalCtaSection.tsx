"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function ContactFinalCtaSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <ScrollReveal className="mx-auto w-full max-w-[1360px] px-6 sm:px-10 lg:px-16">
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden rounded-3xl bg-zinc-900 px-6 py-16 text-center shadow-2xl sm:px-12 lg:px-24 lg:py-20">
          {/* Background Texture Image */}
          <div className="absolute inset-0 z-0  mix-blend-luminosity">
            <Image
              src="/images/contact/Section - FINAL CTA (1).png"
              alt="Background pattern"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 1200px"
            />
          </div>

          {/* Foreground Content */}
          <div className="relative z-10 flex max-w-[720px] flex-col items-center gap-4">
            <span className="font-['Inter'] text-xs font-semibold uppercase tracking-wide text-indigo-300">
              Still can&apos;t find it?
            </span>

            <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-white sm:text-4xl md:text-[42px] md:leading-[1.18]">
              We&apos;re glad to point you in the right direction.
            </h2>

            <p className="max-w-[540px] pt-1 font-['Inter'] text-base font-normal leading-relaxed text-neutral-300">
              Choose a support path above, or send us a message — we&apos;ll route it to the right team.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-6">
              <Link
                href="#fast-paths"
                className="inline-flex items-center justify-center rounded-full bg-blue-600 px-7 py-3.5 font-['Inter'] text-base font-semibold text-white shadow-lg shadow-blue-600/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0"
              >
                Choose a support path
              </Link>
              <Link
                href="/help-centre"
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-transparent px-7 py-3.5 font-['Inter'] text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 active:translate-y-0"
              >
                Visit Help centre
              </Link>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
