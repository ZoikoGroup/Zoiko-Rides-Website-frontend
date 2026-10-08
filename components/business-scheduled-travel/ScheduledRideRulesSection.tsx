"use client";

import { FileText, CreditCard, Accessibility } from "lucide-react";

const rules = [
  {
    icon: FileText,
    title: "Policies & approvals",
    description:
      "Some scheduled rides need approval under your organization’s travel policy.",
  },
  {
    icon: CreditCard,
    title: "Costs & billing",
    description:
      "Cost centers and billing details are set in your signed-in business controls.",
  },
  {
    icon: Accessibility,
    title: "Accessibility",
    description:
      "Add assistance and vehicle needs before booking so capacity can be planned.",
  },
];

export default function ScheduledRideRulesSection() {
  return (
    <section className="w-full bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-12 xl:px-20">
      <div className="mx-auto max-w-[1240px]">
        
        {/* Section Heading */}
        <div className="max-w-[640px]">
          <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
            Rules that apply to every<br className="hidden sm:inline" /> scheduled ride
          </h2>
        </div>

        {/* 3 Rule Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {rules.map((rule) => {
            const Icon = rule.icon;

            return (
              <div
                key={rule.title}
                className="flex flex-col rounded-3xl border border-gray-200/80 bg-white p-7 sm:p-8 shadow-[0_1px_3px_rgba(0,0,0,0.02)] transition-all hover:border-gray-300"
              >
                {/* Circular Icon Pill */}
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EBF1FF] text-[#2457FF]">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mt-6 font-['Space_Grotesk'] text-lg font-bold text-[#0B1528] sm:text-xl">
                  {rule.title}
                </h3>

                <p className="mt-2.5 font-['Inter'] text-sm leading-relaxed text-[#475569]">
                  {rule.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
