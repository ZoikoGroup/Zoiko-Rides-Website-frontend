"use client";

import { Lock, CheckCircle2, CircleCheck, Shield, CirclePlus } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const STANDARDS = [
  {
    icon: Lock,
    text: "No internal IDs, tokens or cross-tenant data are ever shown here.",
  },
  {
    icon: CheckCircle2,
    text: "Fully usable by keyboard, with visible focus at every step.",
  },
  {
    icon: CirclePlus,
    text: "Terms and attestations are versioned — marketing consent is never preselected.",
  },
  {
    icon: Shield,
    text: "Works reflowed at 400% zoom, and stacks cleanly on any screen.",
  },
];

export function SetupStandardsBar() {
  return (
    <section className="py-16 bg-white border-t border-b border-slate-200">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal>
          <div className="rounded-2xl border border-slate-200 bg-white p-8 max-w-5xl mx-auto shadow-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
              {STANDARDS.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.text}
                    className={`flex flex-col gap-3 pt-6 sm:pt-0 ${
                      index !== 0 ? "sm:pl-7" : ""
                    }`}
                  >
                    <div className="text-[#245DFF]">
                      <Icon className="w-5 h-5 stroke-[2]" />
                    </div>
                    <p className="text-xs font-normal text-[#64748B] font-sans leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
