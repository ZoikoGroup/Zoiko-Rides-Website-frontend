"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Info } from "lucide-react";

const PRIVACY_ROWS = [
  {
    title: "Classification",
    desc: "Accessibility and disability-related information is treated as sensitive personal data, with restricted access.",
  },
  {
    title: "Minimization",
    desc: "We don't ask for a diagnosis or medical detail by default — only what's needed to help.",
  },
  {
    title: "Purpose-based access",
    desc: "Only the teams who need it for support or ride-matching can see it.",
  },
  {
    title: "Analytics",
    desc: "Feedback text and accessibility details are never sent to standard analytics — this page's own usage metrics stay anonymous and separate.",
  },
];

export function AccessibilityStatementPrivacySection() {
  return (
    <section className="w-full bg-white border-b border-stone-200 pt-16 pb-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="w-full max-w-[1160px] flex flex-col justify-start items-start gap-7">
          <ScrollReveal>
            <div className="w-full max-w-[760px] flex flex-col justify-start items-start gap-3">
              <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
                Privacy
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-tight sm:leading-10">
                How accessibility information is handled
              </h2>
            </div>
          </ScrollReveal>

          {/* 4-Row Card */}
          <ScrollReveal delay={0.08} className="w-full max-w-[760px]">
            <div className="bg-neutral-50 rounded-xl outline outline-1 outline-offset-[-1px] outline-stone-200 overflow-hidden divide-y divide-stone-200 shadow-sm">
              {PRIVACY_ROWS.map((row) => (
                <div
                  key={row.title}
                  className="px-4 py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-start gap-1 sm:gap-6"
                >
                  <div className="w-full sm:w-52 lg:w-56 shrink-0 text-xs font-semibold text-zinc-900 font-['Inter'] leading-5">
                    {row.title}
                  </div>
                  <div className="flex-1 text-sm font-normal text-gray-600 font-['Inter'] leading-5">
                    {row.desc}
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Bottom Note Card with link to Privacy */}
          <ScrollReveal delay={0.12} className="w-full max-w-[760px]">
            <div className="px-5 py-4 bg-stone-100 rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-200 flex items-center gap-3.5 shadow-sm">
              <div className="size-4 flex items-center justify-center shrink-0 text-gray-600">
                <Info className="size-4 text-gray-600" />
              </div>
              <p className="text-sm font-normal text-gray-600 font-['Inter'] leading-5">
                For how we handle personal data more broadly, see{" "}
                <Link
                  href="/privacy"
                  className="text-blue-800 font-semibold hover:underline inline-flex items-center"
                >
                  Privacy →
                </Link>
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
