"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function TalkToSalesHeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0A1128] py-16 sm:py-20 md:py-24">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-indigo-600/10 blur-3xl" />

      
      <ScrollReveal className="relative mx-auto flex w-full max-w-[1360px] flex-col items-center justify-between gap-12 px-6 sm:px-10 lg:flex-row lg:gap-14 lg:px-16">

        {/* Left Column: Heading & CTAs */}
        <div className="flex flex-1 flex-col items-start gap-4">
          <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-orange-300">
            BUSINESS · TALK TO SALES
          </span>

          <h1 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl md:leading-[1.15]">
            Tell us what your
            <br />
            organization needs from
            <br />
            business mobility
          </h1>

          {/* Orange Accent Bar */}
          <div className="h-1 w-20 rounded-full bg-orange-300" />

          <p className="max-w-[480px] font-sans text-base font-normal leading-relaxed text-blue-200 sm:text-lg">
            A short conversation, not a questionnaire. We only need a small amount of context to route you to the right person.
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-3.5">
            <Link
              href="#start-conversation"
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-7 py-3.5 font-sans text-base font-semibold text-white shadow-lg shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0"
            >
              Start the conversation
            </Link>
            <Link
              href="/business-overview"
              className="inline-flex items-center justify-center rounded-full border border-white/50 px-7 py-3.5 font-sans text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 active:translate-y-0"
            >
              Explore Business travel
            </Link>
          </div>
        </div>

        {/* Right Column: Hero Image */}
        <div className="relative h-72 w-full max-w-[560px] flex-1 overflow-hidden rounded-[20px] shadow-2xl sm:h-84 lg:h-96">
          <Image
            src="/images/business-talk-to-sales/Background.png"
            alt="Business representative discussing business mobility"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 560px"
          />
        </div>
            </ScrollReveal>
    </section>
  );
}
