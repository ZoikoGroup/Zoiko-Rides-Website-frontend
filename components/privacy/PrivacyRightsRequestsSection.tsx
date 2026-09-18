"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import {
  FileText,
  Pencil,
  ArrowUpToLine,
  Minus,
  Download,
  X,
  ShieldAlert,
  LifeBuoy,
  Hexagon,
  Trash,
  SquareMinus,
  RefreshCcw,
  LucideRefreshCcwDot,
  LucideRefreshCcw,
  Shield,
} from "lucide-react";

const RIGHTS = [
  {
    title: "Access / copy",
    description: "Request a copy of the personal data we hold about you.",
    icon: FileText,
  },
  {
    title: "Correction",
    description: "Ask us to fix inaccurate or outdated information.",
    icon: Pencil,
  },
  {
    title: "Deletion / erasure",
    description: "Ask us to delete your personal data, where applicable.",
    icon: Trash,
  },
  {
    title: "Restriction",
    description: "Ask us to limit how your data is processed.",
    icon: SquareMinus,
  },
  {
    title: "Portability",
    description: "Request your data in a portable format, where it applies.",
    icon: Download,
  },
  {
    title: "Objection",
    description: "Object to certain uses of your data, where that right applies.",
    icon: X,
  },
  {
    title: "Consent withdrawal",
    description: "Withdraw consent at any time where consent was the basis used.",
    icon: LucideRefreshCcw,
  },
  {
    title: "Appeal / complaint",
    description: "Raise a concern with us or an approved regulator, where available.",
    icon: Shield,
  },
];

export function PrivacyRightsRequestsSection() {
  return (
    <section id="rights-requests" className="bg-[#f8f7f5] border-b border-stone-200 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
        <ScrollReveal>
          <div className="max-w-3xl">
            <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
              Your rights
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-zinc-900 font-['Space_Grotesk'] leading-tight">
              Privacy rights &amp; requests
            </h2>
            <p className="mt-3 text-sm sm:text-base text-stone-500 font-['Inter'] leading-relaxed">
              Available rights depend on your jurisdiction, role, and the specific processing involved — we don&apos;t assume every right applies universally.
            </p>
          </div>
        </ScrollReveal>

        {/* 8 Rights 4x2 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {RIGHTS.map((r, idx) => {
            const Icon = r.icon;
            return (
              <ScrollReveal key={r.title} delay={idx * 0.03}>
                <div className="h-full p-6 bg-white rounded-2xl border border-stone-200/90 shadow-[0_1px_3px_rgba(0,0,0,0.02)] flex flex-col items-start gap-2.5">
                  <div className="size-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
                    <Icon className="size-4" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-zinc-900 font-['Space_Grotesk'] pt-1">
                    {r.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-500 font-['Inter'] leading-relaxed">
                    {r.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Informational Callout Box */}
        <ScrollReveal delay={0.3} className="w-full max-w-4xl">
          <div className="p-5 rounded-2xl bg-white border border-stone-200/90 shadow-[0_1px_3px_rgba(0,0,0,0.02)] flex items-start sm:items-center gap-3">
            <Shield className="size-4 text-stone-400 shrink-0 mt-0.5 sm:mt-0" />
            <p className="text-xs sm:text-sm text-stone-500 font-['Inter'] leading-relaxed">
              Exercising a right never requires creating an account or going through a sales conversation. Submit a request through our privacy request entry, and we&apos;ll route it appropriately.
            </p>
          </div>
        </ScrollReveal>

        {/* Start a privacy request CTA */}
        <ScrollReveal delay={0.35}>
          <div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 transition-colors font-['Inter']"
            >
              Start a privacy request
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
