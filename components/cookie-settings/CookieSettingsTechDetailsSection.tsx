"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function CookieSettingsTechDetailsSection() {
  return (
    <section className="w-full bg-white border-b border-stone-200 py-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="w-full max-w-[1160px] flex flex-col justify-start items-start gap-7">
          <ScrollReveal>
            <div className="w-full max-w-[760px] flex flex-col justify-start items-start gap-3">
              <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
                Technology details
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-tight sm:leading-10">
                Where the facts come from
              </h2>
              <p className="text-sm font-normal leading-6 text-gray-600 font-['Inter'] max-w-3xl">
                Cookie Settings never creates its own disclosure — every technology, provider, and duration shown here is read directly from the Cookies registry.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <Link
              href="/cookies#registry"
              className="inline-flex items-center rounded-full bg-white px-5 py-2.5 outline outline-1 outline-offset-[-1px] outline-stone-300 text-xs font-semibold text-zinc-900 hover:bg-stone-50 transition-colors font-['Inter'] leading-5 shadow-sm"
            >
              Open the full technology registry →
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
