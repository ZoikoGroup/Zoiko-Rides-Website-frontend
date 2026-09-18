"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Info } from "lucide-react";

export function CookieSettingsRequiredProcessingSection() {
  return (
    <section className="w-full bg-stone-100 border-b border-stone-200 py-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="w-full max-w-[1160px] flex flex-col justify-start items-start gap-7">
          <ScrollReveal>
            <div className="w-full max-w-[760px] flex flex-col justify-start items-start gap-3">
              <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
                Required processing
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-tight sm:leading-10">
                What isn&apos;t optional
              </h2>
              <p className="text-sm font-normal leading-6 text-gray-600 font-['Inter'] max-w-3xl">
                We don&apos;t invent a generic &quot;Necessary&quot; category here — only source-approved non-manageable purposes are listed, with the reason they can&apos;t be switched off.
              </p>
            </div>
          </ScrollReveal>

          {/* Empty State Card */}
          <ScrollReveal delay={0.06} className="w-full max-w-[640px]">
            <div className="rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-200 bg-white px-6 py-8 flex flex-col items-center text-center gap-2 shadow-sm">
              <div className="flex size-7 items-center justify-center text-gray-500">
                <Info className="size-6" />
                  
              </div>
              <h3 className="pt-1.5 text-base font-bold text-zinc-900 font-['Inter'] leading-6">
                No source-approved non-manageable purposes published yet
              </h3>
              <p className="text-xs font-normal text-gray-500 font-['Inter'] leading-5 max-w-[420px]">
                Once published, each one will show a non-interactive status and an approved rationale — never a disabled-looking toggle used as theatre.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
