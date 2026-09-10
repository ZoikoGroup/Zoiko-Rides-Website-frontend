"use client";

import Link from "next/link";
import { Calendar, Shield, CheckCircle2, Info } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const SCHEDULE_POINTS = [
  {
    icon: Calendar,
    title: "Planned",
    description: "Set future pickup windows ahead of the trip.",
  },
  {
    icon: Shield,
    title: "Capacity protected",
    description: "Held according to your agreement and current rules.",
  },
  {
    icon: CheckCircle2,
    title: "Operationally assured",
    description: "Managed toward reliable pickup, subject to conditions.",
  },
];

export function ScheduledTravelSection() {
  return (
    <section id="scheduled-travel" className="py-20 bg-[#F7F8F9] border-b border-[#E5E7EB]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Column: Heading & Button */}
            <div className="lg:col-span-6 flex flex-col justify-start items-start gap-3.5">
              <div className="text-xs font-semibold tracking-tight text-[#64748B] font-heading uppercase">
                PLAN AHEAD
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1528] font-heading leading-10">
                Scheduled &amp; recurring
                <br />
                business travel
              </h2>

              <p className="text-base font-normal text-[#64748B] font-sans leading-6">
                Plan future or recurring business travel where supported by your agreement and current
                service availability — a capacity-managed journey, not a timer on an on-demand request.
              </p>

              <div className="pt-2">
                <Link
                  href="/business/how-it-works"
                  className="px-6 py-3.5 bg-transparent hover:bg-slate-200 text-[#0B1528] rounded-[999px] outline outline-1 outline-offset-[-1px] outline-[#0B1528] text-base font-semibold font-heading inline-flex justify-center items-center transition-colors"
                >
                  See How it works
                </Link>
              </div>
            </div>

            {/* Right Column: Card with points & SLA note */}
            <div className="lg:col-span-6">
              <div className="bg-white rounded-[20px] outline outline-1 outline-offset-[-1px] outline-[#E5E7EB] p-7 flex flex-col justify-start items-start gap-4 shadow-xs">
                {SCHEDULE_POINTS.map((point) => {
                  const Icon = point.icon;
                  return (
                    <div
                      key={point.title}
                      className="w-full py-3 border-b border-[#E5E7EB] flex items-start gap-3.5 last:border-b-0"
                    >
                      <div className="size-7 bg-[#F1F5F9] rounded-lg flex items-center justify-center text-[#245DFF] shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </div>

                      <div className="flex flex-col justify-start items-start gap-0.5">
                        <h3 className="text-sm font-bold text-[#0B1528] font-heading leading-5">
                          {point.title}
                        </h3>
                        <p className="text-xs font-normal text-[#64748B] font-sans leading-5">
                          {point.description}
                        </p>
                      </div>
                    </div>
                  );
                })}

                {/* Orange SLA Note */}
                <div className="w-full mt-2 bg-[#FFF7ED] text-[#EA580C] rounded-[10px] p-3.5 flex items-start gap-2.5 text-xs font-normal font-sans leading-5">
                  <Info className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
                  <p>
                    &quot;Guaranteed&quot; or &quot;reserved&quot; language only applies where a real SLA and
                    remedy are part of your agreement.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
