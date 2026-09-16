"use client";

import { UserCheck, Car, FileCheck, ShieldAlert, UserRound, Lock, FileText, Shield } from "lucide-react";

const readinessFactors = [
  {
    title: "Identity",
    description:
      "Risk-based checks may apply where policy supports them. A failed signal triggers review — never guilt or an automatic deactivation.",
    icon: UserRound,
  },
  {
    title: "Vehicle",
    description:
      "Vehicle capability, restrictions and market context are source-controlled, not self-declared on this page.",
    icon: Lock,
  },
  {
    title: "Policy",
    description:
      "Market and program rules set the applicable requirements for this account and vehicle.",
    icon: FileText,
  },
  {
    title: "Restrictions",
    description:
      "Any restriction state is shown plainly, separate from safety-incident handling.",
    icon:Shield,
  },
];

export default function BeforeGoingOnlineReadinessSection() {
  return (
    <section className="relative w-full bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto flex w-full max-w-[1360px] flex-col items-start gap-12 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[760px] flex-col items-start gap-3">
          <span className="font-sans text-xs font-semibold uppercase tracking-wider text-blue-600">
            Before Going Online
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Readiness, identity &amp; vehicle
          </h2>
          <p className="font-sans text-base leading-relaxed text-gray-600">
            Readiness is decided by identity, driver, vehicle, policy and restriction state together — the public page never behaves like an eligibility engine or a bypass.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {readinessFactors.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group flex flex-col justify-start gap-3 rounded-2xl border border-stone-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
              >
                <div className="flex size-11 items-center justify-center rounded-xl bg-indigo-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                  <Icon className="size-5" />
                </div>
                <h3 className="font-['Space_Grotesk'] text-lg font-bold text-zinc-900">
                  {item.title}
                </h3>
                <p className="font-sans text-sm leading-relaxed text-gray-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
