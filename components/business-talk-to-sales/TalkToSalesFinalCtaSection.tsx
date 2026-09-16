"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function TalkToSalesFinalCtaSection() {
  return (
    <section className="w-full bg-white pb-20 pt-8 sm:pb-28">
      
      <ScrollReveal className="mx-auto max-w-[1100px] px-6 sm:px-10">

        <div className="relative overflow-hidden rounded-3xl bg-[#0A1128] px-8 py-16 text-center text-white shadow-2xl sm:px-16 md:py-20">
          {/* Background Texture / Gradient Image */}
          <div className="pointer-events-none absolute inset-0 ">
            <Image
              src="/images/business-talk-to-sales/Gradient.png"
              alt="Background Gradient"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative mx-auto flex max-w-[700px] flex-col items-center gap-4">
            <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight sm:text-4xl">
              Ready to start the conversation?
            </h2>
            <p className="font-sans text-base leading-relaxed text-blue-200 sm:text-lg">
              A short intake — no traveler or trip details required.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="#start-conversation"
                className="inline-flex items-center justify-center rounded-full bg-blue-600 px-7 py-3.5 font-sans text-base font-semibold text-white shadow-lg shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0"
              >
                Start the conversation
              </Link>
              <Link
                href="/business-support"
                className="inline-flex items-center justify-center rounded-full border border-white/50 px-7 py-3.5 font-sans text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 active:translate-y-0"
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
