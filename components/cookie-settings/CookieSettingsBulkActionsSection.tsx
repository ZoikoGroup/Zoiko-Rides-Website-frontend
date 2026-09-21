"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { CircleMinus } from "lucide-react";

export function CookieSettingsBulkActionsSection() {
  return (
    <section className="w-full bg-stone-100 border-b border-stone-200 py-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="w-full max-w-[1160px] flex flex-col justify-start items-start gap-7">
          <ScrollReveal>
            <div className="w-full max-w-[760px] flex flex-col justify-start items-start gap-3">
              <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
                Bulk actions
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-8">
                Allow or disable all optional purposes
              </h2>
              <p className="text-sm font-normal leading-6 text-gray-600 font-['Inter'] max-w-5xl">
                Shown with equal weight — no &quot;recommended&quot; choice — and only offered once real optional purposes exist to act on.
              </p>
            </div>
          </ScrollReveal>

          {/* Empty State Card */}
          <ScrollReveal delay={0.06} className="w-full max-w-[640px]">
            <div className="rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-200 bg-white px-6 py-8 flex flex-col items-center text-center gap-2 shadow-sm">
              <div className="flex size-7 items-center justify-center text-gray-500">
                <CircleMinus className="size-6" stroke="currentColor" />
                  
              </div>
              <h3 className="pt-1.5 text-base font-bold text-zinc-900 font-['Inter'] leading-6">
                Bulk actions aren&apos;t shown right now
              </h3>
              <p className="text-xs font-normal text-gray-500 font-['Inter'] leading-5 max-w-[440px]">
                With no manageable optional purposes published yet, &quot;Allow all&quot; and &quot;Disable all&quot; would have nothing to act on — so they&apos;re omitted rather than shown non-functional.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
