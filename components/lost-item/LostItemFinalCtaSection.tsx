"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function LostItemFinalCtaSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-20">
      <ScrollReveal className="mx-auto w-full max-w-[1360px] px-6 sm:px-10 lg:px-16">
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden rounded-3xl bg-zinc-900 px-6 py-16 text-center shadow-2xl sm:px-12 lg:px-24 lg:py-20">
          {/* Background Texture */}
          <div className="absolute inset-0 z-0  mix-blend-luminosity">
            <Image
              src="/images/lost-item/Section - FINAL CTA (2).png"
              alt="Background texture"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 1200px"
            />
          </div>

          {/* Foreground Content */}
          <div className="relative z-10 flex max-w-[720px] flex-col items-center gap-4">
            <span className="font-['Inter'] text-xs font-semibold uppercase tracking-wide text-indigo-300">
              Ready when you are
            </span>

            <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-white sm:text-4xl md:text-[40px]">
              Let&apos;s get your report started.
            </h2>

            <p className="max-w-[520px] pt-1 font-['Inter'] text-base font-normal leading-relaxed text-neutral-300">
              It only takes a minute, and you can always add more detail later through support.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-6">
              <Link
                href="#step-1"
                className="inline-flex items-center justify-center rounded-full bg-blue-600 px-7 py-3.5 font-['Inter'] text-base font-semibold text-white shadow-lg shadow-blue-600/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0"
              >
                Report a lost item
              </Link>
              <Link
                href="/help-center"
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
