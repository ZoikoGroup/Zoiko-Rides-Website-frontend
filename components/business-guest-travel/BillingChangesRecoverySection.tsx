"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const recoveryCards = [
  {
    icon: (
      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#EBF3FF] text-[#2563EB]">
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <line x1="2" y1="10" x2="22" y2="10" />
        </svg>
      </div>
    ),
    title: "Payer & cost center",
    description: "Shown only when configured — never a hard-coded rate, discount or tax treatment.",
    href: "/cost-billing-reporting",
  },
  {
    icon: (
      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FEF6E9] text-[#B45309]">
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <polyline points="12 7 12 12 15 14" />
        </svg>
      </div>
    ),
    title: "Quote expired",
    description: "A fresh quote is pulled before anything proceeds.",
  },
  {
    icon: (
      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FEF6E9] text-[#B45309]">
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <polyline points="12 7 12 12 15 14" />
        </svg>
      </div>
    ),
    title: "Guest unreachable",
    description: "Original booking evidence is preserved while we retry.",
  },
  {
    icon: (
      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FEF6E9] text-[#B45309]">
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="4" y1="12" x2="15" y2="12" />
          <polyline points="11 8 15 12 11 16" />
          <line x1="19" y1="7" x2="19" y2="17" />
        </svg>
      </div>
    ),
    title: "Reassignment",
    description: "A new driver replaces the old — stale identity is never shown.",
  },
  {
    icon: (
      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FEF6E9] text-[#B45309]">
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <line x1="8" y1="12" x2="16" y2="12" />
        </svg>
      </div>
    ),
    title: "No supply / fulfillment risk",
    description: "Shown honestly — original booking evidence stays intact.",
  },
  {
    icon: (
      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FEF6E9] text-[#B45309]">
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      </div>
    ),
    title: "Provider degraded",
    description: "Never silently replaces canonical booking or trip truth.",
  },
];

export default function BillingChangesRecoverySection() {
  return (
    <section className="w-full bg-[#F5F4F1] py-16 sm:py-20 md:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col gap-10 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[850px] flex-col items-start gap-3">
          <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-slate-500">
            GOOD TO KNOW
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-gray-900 sm:text-4xl">
            Billing, changes &amp; recovery
          </h2>
        </div>

        {/* 6 Cards Grid */}
        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {recoveryCards.map((item, index) => {
            const cardEl = (
              <div
                key={index}
                className="flex flex-col justify-start gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
              >
                {item.icon}

                <div className="flex flex-col gap-1.5">
                  <h3 className="font-['Space_Grotesk'] text-sm font-bold text-gray-900 sm:text-base">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs leading-relaxed text-slate-500">
                    {item.description}
                  </p>
                </div>
              </div>
            );

            if (item.href) {
              return (
                <Link key={index} href={item.href} className="block transition-transform hover:-translate-y-0.5">
                  {cardEl}
                </Link>
              );
            }

            return cardEl;
          })}
        </div>
      </ScrollReveal>
    </section>
  );
}
