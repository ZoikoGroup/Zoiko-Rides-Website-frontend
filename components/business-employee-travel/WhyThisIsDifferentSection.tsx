"use client";

import { CircleCheck, Clock, CreditCard, Lock, LucideIcon } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface DiffCard {
  title: string;
  description: string;
  iconPath: LucideIcon;
}

const diffCards: DiffCard[] = [
  {
    title: "Governed policy",
    description: "Rules apply consistently, not ad hoc.",
    iconPath: CircleCheck,
  },
  {
    title: "Mobility assurance",
    description: "Where real SLAs exist — never assumed.",
    iconPath: Clock,
  },
  {
    title: "Transparent commercial truth",
    description: "Pricing and roles from one canonical source.",
    iconPath: CreditCard,
  },
  {
    title: "Evidence-first operations",
    description: "Immutable, versioned, ledger-derived records.",
    iconPath: Lock,
  },
];

export default function WhyThisIsDifferentSection() {
  return (
    <section className="w-full bg-stone-100 py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-start gap-8 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col items-start gap-3">
          <span className="font-['Space_Grotesk'] text-xs font-semibold tracking-wider text-zinc-500 uppercase">
            PRIVACY &amp; EVIDENCE
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl md:text-[40px]">
            Why this is different
          </h2>
        </div>

        {/* 4 Feature Cards */}
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {diffCards.map((card, idx) => {
            const Icon = card.iconPath;
            return (
              <div
                key={idx}
                className="flex min-h-[160px] flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-blue-600">
                    <Icon className="w-4 h-4 text-[#2457FF]" />
                  </div>

                  <h3 className="mt-4 font-sans text-xs sm:text-sm font-bold text-zinc-900">
                    {card.title}
                  </h3>
                </div>

                <p className="mt-2 font-sans text-xs text-zinc-600 leading-5">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Tenant Isolation Note */}
        <p className="max-w-[950px] font-sans text-xs text-zinc-500 leading-5">
          Tenant isolation, scoped access and purpose-based visibility apply throughout — your organization&apos;s data stays separate, and admin access is never unlimited.
        </p>
      </ScrollReveal>
    </section>
  );
}
