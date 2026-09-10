"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, Info } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const CHECKLIST_ITEMS = [
  "A few short steps — identity, organization, then review",
  "Nothing is created until you review and confirm",
  "Market and setup availability are confirmed as you go",
];

export function CreateBusinessHeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#0B111E] text-white py-14 lg:py-20">
      {/* Background graphic */}
      <div className="absolute inset-0 opacity-25 pointer-events-none">
        <Image
          src="/images/create-business-account/section-1.png"
          alt=""
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B111E] via-[#0B111E]/50 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Heading and Value Props */}
          <div className="lg:col-span-7 flex flex-col justify-start items-start">
            <ScrollReveal className="w-full max-w-[543px]">
              {/* Category Breadcrumb */}
              <div className="text-xs font-semibold font-heading tracking-tight text-[#60A5FA] uppercase leading-5">
                BUSINESS
              </div>

              {/* Main Headline */}
              <h1 className="mt-2 text-4xl sm:text-5xl font-bold font-heading text-white leading-[54px] tracking-tight">
                Create Business Account
              </h1>

              {/* Orange Accent Bar */}
              <div className="w-24 h-1 bg-[#FF9500] mt-3" />

              {/* Description */}
              <p className="mt-4 text-base font-normal text-[#94A3B8] font-sans leading-6 max-w-[460px]">
                Set up organization-managed travel for your team — arrange rides, apply travel
                controls, and manage business costs where enabled for your market.
              </p>

              {/* Checklist items */}
              <div className="mt-6 flex flex-col gap-3">
                {CHECKLIST_ITEMS.map((text) => (
                  <div key={text} className="flex items-center gap-2.5 text-sm text-[#94A3B8] font-sans">
                    <div className="w-4 h-4 rounded-full bg-[#245DFF]/20 flex items-center justify-center text-[#60A5FA] shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                    </div>
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Begin Setup Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <ScrollReveal delay={0.15} className="w-full max-w-[522px]">
              <div className="bg-white rounded-[20px] p-7 sm:p-8 shadow-[0px_30px_60px_-20px_rgba(0,0,0,0.50)] flex flex-col gap-4 text-zinc-900 border border-slate-100">
                <div className="flex flex-col gap-1.5">
                  <h2 className="text-lg font-bold font-heading text-[#0B1528] leading-6">
                    Begin setup
                  </h2>
                  <p className="text-sm font-normal text-[#64748B] font-sans leading-relaxed">
                    This creates a new organization account for Zoiko for Business. If your
                    organization already has one, sign in instead to avoid a duplicate.
                  </p>
                </div>

                <a
                  href="#how-setup-works"
                  className="w-full py-3.5 bg-[#245DFF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-[999px] text-base font-semibold font-heading text-center transition-all duration-200 shadow-sm inline-block"
                >
                  Begin setup
                </a>

                <div className="text-center text-xs font-normal text-[#64748B] font-sans pt-1">
                  Already using Zoiko for Business?{" "}
                  <Link
                    href="/business/sign-in"
                    className="text-[#245DFF] font-semibold font-heading hover:underline"
                  >
                    Business sign in
                  </Link>
                </div>

                {/* Bottom Callout Note */}
                <div className="p-3.5 bg-[#F8FAFC] rounded-xl outline outline-1 outline-offset-[-1px] outline-slate-200/80 flex items-start gap-2.5 text-xs text-[#64748B] font-sans leading-relaxed">
                  <Info className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                  <span>
                    Just need a ride? This is for setting up a business account, not booking a trip —{" "}
                    <Link href="/get-a-ride" className="text-[#245DFF] font-medium hover:underline">
                      try Get a ride instead
                    </Link>
                    .
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
