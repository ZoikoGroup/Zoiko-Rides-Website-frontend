"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Info } from "lucide-react";

export function AccessibilityStatementKnownBarriersSection() {
  return (
    <section className="w-full bg-stone-100 border-b border-stone-200 py-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="w-full max-w-[1160px] flex flex-col justify-start items-start gap-7">
          <ScrollReveal>
            <div className="w-full max-w-[760px] flex flex-col justify-start items-start gap-3">
              <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
                Known barriers
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-tight sm:leading-8">
                Barriers we&apos;re aware of
              </h2>
              <p className="text-sm sm:text-base font-normal leading-6 text-gray-600 font-['Inter'] max-w-3xl">
                Open, material barriers are never left off this page once they&apos;re known — we show them plainly, with any verified workaround.
              </p>
            </div>
          </ScrollReveal>

          {/* Centered Empty/Status State Card */}
          <ScrollReveal delay={0.08} className="w-full max-w-[640px]">
            <div className="w-full px-6 py-8 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-200 flex flex-col items-center text-center gap-2 shadow-sm">
              <div className="size-8 rounded-full bg-stone-100 flex items-center justify-center text-gray-500 mb-1">
                <Info className="size-4 text-gray-500" />
              </div>
              <h3 className="text-zinc-900 text-base font-bold font-['Inter'] leading-6">
                No barriers currently published to this statement
              </h3>
              <p className="text-gray-500 text-xs font-normal font-['Inter'] leading-5 max-w-[460px]">
                This reflects what&apos;s been approved for publication in this environment — it isn&apos;t a claim that no barriers exist. If you&apos;ve hit one, please use Report a barrier below.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
