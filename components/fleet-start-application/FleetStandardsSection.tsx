"use client";

import React from "react";
import {
  Car,
  UserCheck,
  ShieldCheck,
  Activity,
  Accessibility,
  ReceiptText,
} from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const STANDARDS = [
  {
    icon: Car,
    title: "Vehicle standards",
    tag: "Inspections required",
    description:
      "Clean, well-maintained, late-model vehicles meeting all local emissions, safety, and passenger class criteria.",
  },
  {
    icon: UserCheck,
    title: "Driver screening",
    tag: "Background checked",
    description:
      "All drivers maintain clean commercial driving records, background clearance, and appropriate municipal licensing.",
  },
  {
    icon: ShieldCheck,
    title: "Commercial insurance",
    tag: "Mandatory coverage",
    description:
      "Active commercial automobile liability insurance fulfilling state and municipal requirements throughout the partnership.",
  },
  {
    icon: Activity,
    title: "Operational reliability",
    tag: "Performance SLA",
    description:
      "Consistent dispatch acceptance, adherence to arrival windows, and professional conduct across all customer trips.",
  },
  {
    icon: Accessibility,
    title: "Accessibility commitment",
    tag: "WAV protocols",
    description:
      "Equipped WAV vehicles and trained personnel to serve riders with accessibility needs respectfully and safely.",
  },
  {
    icon: ReceiptText,
    title: "Transparent settlement",
    tag: "Automated billing",
    description:
      "Automated trip auditing, clear itemized statements, and predictable reconciliation schedules via your partner portal.",
  },
];

export function FleetStandardsSection() {
  return (
    <section className="bg-[#0B1527] py-20 lg:py-28 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <span className="inline-block rounded-full bg-blue-500/10 border border-blue-500/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-400">
            Network Integrity
          </span>
          <h2 className="mt-4 text-3xl font-semibold font-heading sm:text-4xl lg:text-4xl text-white">
            Standards and requirements across all partner fleets
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300">
            Every fleet partner on Zoiko operates under clear, verified quality, safety, and regulatory compliance benchmarks.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {STANDARDS.map((std, idx) => {
            const Icon = std.icon;
            return (
              <ScrollReveal key={std.title} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-slate-800 bg-slate-900/60 p-7 transition-all duration-200 hover:border-slate-700 hover:bg-slate-900">
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-[11px] font-semibold tracking-wide text-blue-400 uppercase bg-blue-900/30 px-2.5 py-0.5 rounded-full border border-blue-800/40">
                      {std.tag}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold font-heading text-white">
                    {std.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                    {std.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
