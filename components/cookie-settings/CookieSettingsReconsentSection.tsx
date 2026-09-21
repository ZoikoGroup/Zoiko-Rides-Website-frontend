"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

function ReloadIcon() {
  return (
    <svg
      className="size-3.5 text-blue-600"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <path d="M2.5 7.5a5.5 5.5 0 1 1 1.6 3.9" strokeLinecap="round" />
      <path d="M2.5 3.5v4h4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg
      className="size-3.5 text-blue-600"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <circle cx="8" cy="8" r="6" />
      <line x1="8" y1="7.5" x2="8" y2="11.5" strokeLinecap="round" />
      <circle cx="8" cy="4.5" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg
      className="size-3.5 text-blue-600"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <path
        d="M8 2l5 2.5v4c0 3.5-3 5.5-5 6.5-2-1-5-3-5-6.5v-4L8 2z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const RECONSENT_RULES = [
  {
    text: "If purposes or the underlying policy change in a way that affects your consent, we reload the current authoritative policy rather than silently reusing your old choice.",
    Icon: ReloadIcon,
  },
  {
    text: "If a save times out, it becomes an unknown outcome — we ask you to refresh and confirm before it's safe to retry, rather than guessing whether it worked.",
    Icon: InfoIcon,
  },
  {
    text: "If a save fails, your in-progress choices stay visible on screen wherever that's privacy-safe to do — you don't have to redo everything from scratch.",
    Icon: ShieldIcon,
  },
  {
    text: "We never promise a specific propagation time for when a saved choice takes effect everywhere it needs to.",
    Icon: InfoIcon,
  },
];

export function CookieSettingsReconsentSection() {
  return (
    <section className="w-full bg-stone-100 border-b border-stone-200 py-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="w-full max-w-[1160px] flex flex-col justify-start items-start gap-7">
          <ScrollReveal>
            <div className="w-full max-w-[760px] flex flex-col justify-start items-start gap-3">
              <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
                Re-consent &amp; recovery
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-tight sm:leading-10">
                When your policy or choices change
              </h2>
            </div>
          </ScrollReveal>

          <div className="flex flex-col items-start gap-3.5 max-w-[700px]">
            {RECONSENT_RULES.map(({ text, Icon }, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.05} className="w-full">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex size-4 shrink-0 items-center justify-center">
                    <Icon />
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

