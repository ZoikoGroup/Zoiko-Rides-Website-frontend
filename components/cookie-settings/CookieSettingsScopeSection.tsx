"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const SCOPES = [
  {
    title: "This browser / device",
    desc: "Not yet source-approved for public display.",
  },
  {
    title: "Your account",
    desc: "Not yet source-approved for public display.",
  },
  {
    title: "Market",
    desc: "Not yet source-approved for public display.",
  },
  {
    title: "Cross-device sync",
    desc: "Never assumed. If this changes, it will be stated explicitly here — not implied.",
  },
];

export function CookieSettingsScopeSection() {
  return (
    <section className="w-full bg-stone-100 border-b border-stone-200 py-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="w-full max-w-[1160px] flex flex-col justify-start items-start gap-7">
          <ScrollReveal>
            <div className="w-full max-w-[760px] flex flex-col justify-start items-start gap-3">
              <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
                Preference scope
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-tight sm:leading-10">
                Where this choice applies
              </h2>
              <p className="text-sm font-normal leading-6 text-gray-600 font-['Inter'] max-w-3xl">
                We only state a scope once it&apos;s source-approved — an unknown scope is shown as unknown, never guessed.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="w-full max-w-[720px]">
            <div className="rounded-xl outline outline-1 outline-offset-[-1px] outline-stone-200 bg-transparent overflow-hidden divide-y divide-stone-200">
              {SCOPES.map((item) => (
                <div
                  key={item.title}
                  className="px-4 py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-start gap-1 sm:gap-6"
                >
                  <div className="w-full sm:w-48 lg:w-56 shrink-0 text-xs font-bold text-zinc-900 font-['Inter'] leading-5">
                    {item.title}
                  </div>
                  <div className="flex-1 text-xs sm:text-sm font-normal text-gray-600 font-['Inter'] leading-5">
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

