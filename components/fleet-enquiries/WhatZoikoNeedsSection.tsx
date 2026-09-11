"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const CRITERIA_PILLARS = [
  {
    image: "/images/fleet-enquries/Background (6).png",
    title: "Organization",
    description: "Legal entity, operating model, and scale.",
  },
  {
    image: "/images/fleet-enquries/Background (7).png",
    title: "Market",
    description: "Where you operate and geographic scope.",
  },
  {
    image: "/images/fleet-enquries/Background (8).png",
    title: "Integration",
    description: "Your technology readiness and capability.",
  },
];

export function WhatZoikoNeedsSection() {
  return (
    <section className="bg-slate-50 py-16 sm:py-20 overflow-hidden border-t border-[#F1F5F9]">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="mx-auto max-w-[1160px] flex flex-col justify-start items-center gap-10">
          {/* Header */}
          <ScrollReveal className="text-center max-w-[750px]">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#0F172A] leading-tight">
              What Zoiko needs to understand
            </h2>
            <p className="mt-4 text-base sm:text-lg font-normal text-[#64748B] font-sans leading-relaxed">
              We&apos;ll ask about your operation to assess fit and market readiness.
            </p>
          </ScrollReveal>

          {/* 3 Pillar Cards */}
          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {CRITERIA_PILLARS.map((item, index) => (
              <ScrollReveal
                key={item.title}
                delay={index * 0.1}
                className="h-full"
              >
                <div className="h-full bg-white rounded-3xl p-6 sm:p-8 outline outline-1 outline-offset-[-1px] outline-[#E2E8F0] hover:outline-[#CBD5E1] transition-all duration-200 shadow-sm flex flex-col items-center text-center gap-5">
                  <div className="relative aspect-[242/140] w-full rounded-2xl overflow-hidden border border-slate-100">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-col items-center gap-1.5">
                    <h3 className="text-xl font-bold font-heading text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-normal text-[#64748B] font-sans leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Privacy Disclaimer Callout Box */}
          <ScrollReveal delay={0.2} className="w-full">
            <div className="w-full bg-[#FFFBEB] rounded-2xl p-6 sm:p-8 outline outline-1 outline-offset-[-1px] outline-[#FDE68A] shadow-sm">
              <p className="text-sm sm:text-base font-normal text-[#92400E] font-sans leading-relaxed">
                <strong className="font-bold text-[#B45309]">Privacy:</strong> Information shared in
                this enquiry is used only for partnership qualification. No public disclosure
                without consent.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
