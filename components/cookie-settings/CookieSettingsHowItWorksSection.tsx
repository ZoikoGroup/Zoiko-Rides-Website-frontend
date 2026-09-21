"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { CheckCircle, CircleCheck } from "lucide-react";

const PRINCIPLES = [
  "Choices are set at the purpose level — for example, a specific measurement or personalization purpose — not as one blanket switch.",
  "Every control you see here comes from an approved purpose and technology list — nothing is added to this page independently.",
  "Optional choices are never turned on for you by default — unless a specific approved policy explicitly says otherwise for that purpose.",
  "What a toggle looks like on screen isn't the same as your recorded consent — the saved, authoritative state is what actually governs.",
];

export function CookieSettingsHowItWorksSection() {
  return (
    <section className="w-full bg-white border-b border-stone-200 py-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="w-full max-w-[1160px] flex flex-col justify-start items-start gap-6">
          <ScrollReveal>
            <div className="w-full max-w-[760px] flex flex-col justify-start items-start gap-2.5">
              <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
                How it works
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-tight sm:leading-10">
                How your choices work
              </h2>
            </div>
          </ScrollReveal>

          <div className="w-full max-w-[700px] flex flex-col justify-start items-start gap-3.5">
            {PRINCIPLES.map((text, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.05} className="w-full">
                <div className="flex items-start gap-3">
                  <div className="mt-1 flex size-4 shrink-0 items-center justify-center">
                    <CircleCheck className="text-blue-600"/>
                  </div>
                  <p className="text-sm font-normal leading-6 text-gray-600 font-['Inter']">
                    {text}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

