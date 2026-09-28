"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const relatedPills = [
  { label: "Safety overview", href: "/safety-overview" },
  { label: "Rider safety", href: "/rider-safety" },
  { label: "Driver safety", href: "/driver-safety" },
  { label: "Accessibility", href: "/accessibility" },
];

export default function FinalCtaSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-center px-6 sm:px-10 lg:px-[140px]">
        {/* Mobile: adds a quick-link pill grid below the CTAs, not on desktop */}
        <div className="flex w-full flex-col items-center gap-2 rounded-[20px] bg-[#12131c] px-6 py-12 text-center lg:hidden">
          <span className="font-['Inter'] text-[13px] font-semibold uppercase tracking-[0.78px] text-[#8fa5ff]">
            Related: Safety overview · Rider safety · Driver safety ·
            Accessibility
          </span>

          <h2 className="pt-1 font-['Space_Grotesk'] text-[26px] font-bold leading-[40.3px] tracking-[-0.26px] text-white">
            Know the standards. Know where to go.
          </h2>

          <p className="max-w-[560px] pt-1 font-['Inter'] text-[16px] leading-[24.8px] text-[#b7b9c8]">
            Urgent safety and everyday reporting are always separate — use
            whichever one actually fits your situation.
          </p>

          <div className="flex flex-col items-stretch gap-3.5 pt-4">
            <Link
              href="/safety-overview#dedicated-safety-critical-path"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#ff5e1a] bg-white px-6 py-3.5 font-['Inter'] text-[15px] font-bold text-[#12131c]"
            >
              <span className="size-2 shrink-0 rounded-full bg-[#ff5e1a]" />
              Urgent Safety
            </Link>
            <Link
              href="/report-an-issue"
              className="inline-flex items-center justify-center rounded-full border border-white/35 px-6 py-3.5 font-['Inter'] text-[15px] font-semibold text-white"
            >
              Report an issue
            </Link>
          </div>

          <div className="grid w-full grid-cols-2 gap-2 pt-6">
            {relatedPills.map((pill) => (
              <Link
                key={pill.label}
                href={pill.href}
                className="inline-flex items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.08] px-4 py-2 font-['Inter'] text-[13px] font-medium text-[#c9d3ff]"
              >
                {pill.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Desktop: original layout, no related-links pill grid */}
        <div className="hidden w-full flex-col items-center gap-2 rounded-[28px] bg-[#12131c] px-[140px] py-16 text-center lg:flex">
          <span className="font-['Inter'] text-[13px] font-semibold uppercase tracking-[0.78px] text-[#8fa5ff]">
            Related: Safety overview · Rider safety · Driver safety ·
            Accessibility
          </span>

          <h2 className="pt-1 font-['Space_Grotesk'] text-[38px] font-bold leading-[46px] tracking-[-0.38px] text-white">
            Know the standards. Know where to go
          </h2>

          <p className="max-w-[560px] pt-1 font-['Inter'] text-base leading-relaxed text-[#b7b9c8]">
            Urgent safety and everyday reporting are always separate — use
            whichever one actually fits your situation.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-4">
            <Link
              href="/safety-overview#dedicated-safety-critical-path"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#ff5e1a] bg-white px-6 py-3.5 font-['Inter'] text-[15px] font-bold text-[#12131c] transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange-50 active:translate-y-0"
            >
              <span className="size-2 shrink-0 rounded-full bg-[#ff5e1a]" />
              Urgent Safety
            </Link>
            <Link
              href="/report-an-issue"
              className="inline-flex items-center justify-center rounded-full border border-white/35 px-6 py-3.5 font-['Inter'] text-[15px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10 active:translate-y-0"
            >
              Report an issue
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
