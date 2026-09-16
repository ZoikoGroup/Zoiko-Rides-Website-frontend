"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const submissionStates = [
  {
    title: "Submitting",
    description: "Sending your enquiry — not yet accepted.",
    badgeBg: "bg-amber-500/20 text-amber-400",
    icon: (
      <svg className="h-4 w-4 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <polyline points="12 7 12 12 9 12" />
      </svg>
    ),
  },
  {
    title: "Received",
    description: "Confirmed only after durable acceptance — no fake instant success.",
    badgeBg: "bg-emerald-500/20 text-emerald-400",
    icon: (
      <svg className="h-4 w-4 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
  },
  {
    title: "Couldn't submit",
    description: "We'll say so plainly, with a retry — your entered values stay in place.",
    badgeBg: "bg-white/10 text-slate-300",
    icon: (
      <svg className="h-4 w-4 text-slate-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <line x1="12" y1="7" x2="12" y2="12" />
        <line x1="12" y1="12" x2="9" y2="9" />
      </svg>
    ),
  },
  {
    title: "Routing unavailable",
    description: "We only claim Received when your enquiry is truly durably stored.",
    badgeBg: "bg-white/10 text-slate-300",
    icon: (
      <svg className="h-4 w-4 text-slate-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <polyline points="12 7 12 12 9 12" />
      </svg>
    ),
  },
];

export default function HonestSubmissionStatesSection() {
  return (
    <ScrollReveal>
<section className="relative w-full overflow-hidden bg-[#0A1128] py-16 sm:py-20 md:py-24">
      {/* Background Image with Dark Navy Overlay */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/business-talk-to-sales/Background.png"
          alt=""
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#0A1128]/85" />
      </div>

      <ScrollReveal className="relative mx-auto flex w-full max-w-[1360px] flex-col gap-10 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[800px] flex-col items-start gap-3">
          <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-blue-400">
            WHAT HAPPENS WHEN YOU SUBMIT
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-white sm:text-4xl md:text-[40px]">
            Honest states, start to finish
          </h2>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {submissionStates.map((state, index) => (
            <div
              key={index}
              className="flex flex-col justify-between rounded-[20px] border border-[#222E48] bg-[#11192C]/85 p-6 backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-slate-500/40"
            >
              <div>
                <div className={`flex h-7 w-7 items-center justify-center rounded-lg ${state.badgeBg}`}>
                  {state.icon}
                </div>

                <h3 className="mt-4 font-['Space_Grotesk'] text-sm font-bold text-white sm:text-base">
                  {state.title}
                </h3>

                <p className="mt-2 font-sans text-xs leading-relaxed text-slate-300">
                  {state.description}
                </p>
              </div>
            </div>
          )
  </ScrollReveal>
  );
}
        </div>

        {/* Disclaimer Callout */}
        <div className="flex items-center gap-2.5 pt-2">
          <svg className="h-4 w-4 shrink-0 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" />
            <polyline points="12 7 12 12 9 12" />
          </svg>
          <p className="font-sans text-xs leading-relaxed text-slate-400 sm:text-sm">
            Retrying after a network issue or double-clicking submit never creates two enquiries. We never promise a response time, meeting or demo on this page.
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}
