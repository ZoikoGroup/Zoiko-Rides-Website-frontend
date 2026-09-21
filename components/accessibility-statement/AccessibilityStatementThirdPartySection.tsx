"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ExternalLink, Shield } from "lucide-react";

export function AccessibilityStatementThirdPartySection() {
  return (
    <section className="w-full bg-white border-b border-stone-200 py-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="w-full max-w-[1160px] flex flex-col justify-start items-start gap-7">
          <ScrollReveal>
            <div className="w-full max-w-[760px] flex flex-col justify-start items-start gap-3">
              <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
                Third-party services
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-tight sm:leading-10">
                Maps, payments &amp; other embedded services
              </h2>
              <p className="text-sm sm:text-base font-normal leading-6 text-gray-600 font-['Inter'] max-w-3xl">
                Some parts of the experience — like maps, payment providers, identity verification, or support tools — come from third parties with their own accessibility posture.
              </p>
            </div>
          </ScrollReveal>

          {/* Note Card */}
          <ScrollReveal delay={0.08} className="w-full max-w-[760px]">
            <div className="px-5 py-4 bg-stone-100 rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-200 flex items-start gap-3.5 shadow-sm">
              <div className="mt-0.5 size-4 flex items-center justify-center shrink-0 text-gray-600">
                <Shield className="size-4 text-gray-600" />
              </div>
              <p className="text-sm font-normal text-gray-600 font-['Inter'] leading-5">
                A third-party provider&apos;s own accessibility claims are theirs, not ours by association — we describe the boundary honestly rather than inheriting their marketing.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
