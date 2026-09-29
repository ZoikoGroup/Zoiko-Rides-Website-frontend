"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function ReportIssueFinalCtaSection() {
  const handleScrollToTopics = () => {
    const topics = document.getElementById("seven-topics");
    if (topics) {
      topics.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="final-cta" className="w-full bg-white pb-20 pt-4">
      <ScrollReveal className="mx-auto flex w-full max-w-[1760px] flex-col px-6 sm:px-10 lg:px-36">
        {/* Rounded Card Container */}
        <div className="relative flex min-h-[340px] w-full flex-col items-center justify-center overflow-hidden rounded-[20px] px-6 py-16 text-center shadow-xl sm:px-12 sm:py-20 lg:py-24">
          {/* Background Image */}
          <Image
            src="/images/report-an-issue/City at night.png"
            alt="Scenic background texture"
            fill
            className="object-cover object-center"
            sizes="(max-width: 1440px) 100vw, 1440px"
          />

          {/* Dark Scenic Tint Overlay */}
          <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-[1px]" />

          {/* Foreground Content */}
          <div className="relative z-10 flex max-w-[760px] flex-col items-center gap-4">
            {/* Subtitle */}
            <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-widest text-white/60">
              READY WHEN YOU ARE
            </span>

            {/* Title */}
            <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
              Whatever happened, there&apos;s a<br className="hidden sm:inline" /> right place for it
            </h2>

            {/* Description */}
            <p className="max-w-[580px] font-['Inter'] text-sm font-normal leading-relaxed text-white/80 sm:text-base">
              Choose an issue to get started, or head straight to Safety if it&apos;s urgent.
            </p>

            {/* Buttons Row */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <Link
                href="#seven-topics"
                onClick={handleScrollToTopics}
                className="inline-flex items-center justify-center rounded-full bg-blue-600 px-7 py-3.5 font-['Inter'] text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500 active:scale-98 cursor-pointer"
              >
                Choose an issue
              </Link>
              <Link
                href="/rider-safety"
                className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/5 px-7 py-3.5 font-['Inter'] text-sm font-bold text-white backdrop-blur-xs transition hover:border-white hover:bg-white/15 active:scale-98"
              >
                Open Safety / SOS
              </Link>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
