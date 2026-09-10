"use client";

import Image from "next/image";
import { CreditCard, FileText, PieChart, Info, type LucideIcon, DollarSign } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface FinanceCard {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FINANCE_CARDS: FinanceCard[] = [
  {
    icon: CreditCard,
    title: "Billing model",
    description: "Reflects the approved artifact and cycle for your organization — not invented here.",
  },
  {
    icon: FileText,
    title: "Invoices & statements",
    description: "Issued from the applicable commercial and legal source for your account.",
  },
  {
    icon: DollarSign,
    title: "Cost allocation",
    description: "Supported through Resources and How it works when approved for your setup.",
  },
];

export function PricingBillingSection() {
  return (
    <section className="relative overflow-hidden py-20  text-white">
      {/* Background Graphic */}
      <div className="absolute inset-0  pointer-events-none">
        <Image
          src="/images/business-pricing/Section - 06 BILLING, INVOICING & PAYMENT.png"
          alt=""
          fill
          className="object-cover object-center"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Header */}
          <div className="mb-12 text-center">
            <div className="text-xs font-semibold tracking-tight text-slate-400 font-heading uppercase">
              FINANCE
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white font-heading leading-tight">
              Billing, invoicing &amp; payment
            </h2>
          </div>

          {/* 3 Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FINANCE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="p-6 bg-slate-900/90 rounded-2xl outline outline-1 outline-offset-[-1px] outline-slate-800 flex flex-col justify-start items-start gap-3 backdrop-blur-sm hover:border-slate-700 transition-colors shadow-lg"
                >
                  <div className="w-9 h-9 bg-slate-800 rounded-[10px] flex items-center justify-center text-blue-400 shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>

                  <h3 className="text-sm font-bold text-white font-heading leading-5 pt-1">
                    {card.title}
                  </h3>

                  <p className="text-xs font-normal text-slate-400 font-sans leading-5">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Bottom Disclaimer Banner */}
          <div className="mt-8 max-w-3xl mx-auto p-4 bg-slate-900/80 rounded-[10px] outline outline-1 outline-offset-[-1px] outline-slate-800 flex items-center gap-3 backdrop-blur-sm">
            <Info className="w-4 h-4 text-amber-500 shrink-0" />
            <p className="text-xs font-normal text-slate-400 font-sans leading-5">
              Disputes, refunds or billing adjustments are handled through Support or your account —
              this page cannot execute them.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
