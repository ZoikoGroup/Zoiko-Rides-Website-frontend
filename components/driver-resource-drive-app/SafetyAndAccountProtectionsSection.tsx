"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const PROTECTION_CARDS = [
  {
    title: "Driver safety",
    description:
      "The canonical driver experience includes a dedicated Safety / SOS entry. Emergency processes and integrations are market-policy controlled.",
    linkText: "Explore Safety",
    href: "/safety/driver-safety",
  },
  {
    title: "Account status",
    description:
      "The canonical Account Status surface shows your account context, restrictions, and decision basis. You can understand why any restrictions exist.",
    linkText: "Explore Account",
    href: "/drive/account",
  },
  {
    title: "Human review & appeal",
    description:
      "Defined adverse actions have a human-review and appeal path. We believe in transparent, evidence-first governance of account decisions.",
    linkText: "Learn about appeals",
    href: "/fleet-and-partner-support",
  },
];

export function SafetyAndAccountProtectionsSection() {
  return (
    <section className="bg-[#F8FAFC] py-16 sm:py-24 overflow-hidden border-b border-stone-200/60">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-12">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col items-center text-center gap-3">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-zinc-900 leading-tight">
            Safety and account protections
          </h2>
          <p className="text-slate-600 text-base sm:text-lg font-normal font-sans max-w-2xl">
            Your safety and account integrity are paramount. The Driver app includes dedicated
            safety controls and transparent account management.
          </p>
        </ScrollReveal>

        {/* 3 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROTECTION_CARDS.map((card, idx) => (
            <ScrollReveal key={card.title} delay={idx * 0.08} className="h-full">
              <div className="h-full p-8 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-200 hover:outline-blue-600 hover:shadow-md transition-all duration-200 flex flex-col justify-between items-start gap-6">
                <div className="flex flex-col gap-3">
                  <h3 className="text-zinc-900 text-xl font-bold font-heading">
                    {card.title}
                  </h3>
                  <p className="text-slate-600 text-base font-normal font-sans leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <Link
                  href={card.href}
                  className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-700 font-semibold font-sans text-base group"
                >
                  <span>{card.linkText}</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
