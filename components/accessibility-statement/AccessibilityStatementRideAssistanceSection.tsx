"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Info } from "lucide-react";

const ASSISTANCE_ROWS = [
  {
    title: "Per-booking needs",
    desc: "You can specify assistance needs for a specific ride, separate from anything saved to your profile.",
  },
  {
    title: "Persistent profile",
    desc: "Where supported, needs can also be saved so you don't have to re-enter them every time.",
  },
  {
    title: "Capability matching",
    desc: "Requests are matched against real vehicle and driver capability — we don't promise a specific vehicle type, timing, or availability in every market.",
  },
  {
    title: "Communication preferences",
    desc: "Where implemented, you can set how you'd like a driver to communicate with you.",
  },
  {
    title: "Extra time",
    desc: "Where implemented, pickup and boarding can account for extra time needed.",
  },
];

export function AccessibilityStatementRideAssistanceSection() {
  return (
    <section id="ride-assistance" className="w-full bg-stone-100 border-b border-stone-200 py-16">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="w-full max-w-[1160px] flex flex-col justify-start items-start gap-7">
          <ScrollReveal>
            <div className="w-full max-w-[760px] flex flex-col justify-start items-start gap-3">
              <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
                Assistance in rides
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-['Space_Grotesk'] leading-tight sm:leading-8">
                How ride assistance works
              </h2>
              <p className="text-sm sm:text-base font-normal leading-6 text-gray-600 font-['Inter'] max-w-3xl">
                We don&apos;t reduce accessibility to a single &quot;accessible ride: yes/no&quot; flag — needs are matched against what&apos;s actually available for your booking.
              </p>
            </div>
          </ScrollReveal>

          {/* 5-Row White Card */}
          <ScrollReveal delay={0.08} className="w-full max-w-[760px]">
            <div className="bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-stone-200 overflow-hidden divide-y divide-stone-200 shadow-sm">
              {ASSISTANCE_ROWS.map((row) => (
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

          {/* Bottom Note Card */}
          <ScrollReveal delay={0.12} className="w-full max-w-[760px]">
            <div className="px-5 py-4 bg-stone-100 rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-200 flex items-start gap-3.5 shadow-sm">
              <div className="mt-0.5 size-4 flex items-center justify-center shrink-0 text-gray-600">
                <Info className="size-4 text-gray-600" />
              </div>
              <p className="text-sm font-normal text-gray-600 font-['Inter'] leading-5">
                We don&apos;t claim accessible vehicle supply is available in every city or market — availability depends on what&apos;s actually live where you are.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
