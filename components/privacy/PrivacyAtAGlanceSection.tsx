"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import {
  CreditCard,
  Inbox,
  User,
  Clock,
  CheckCircle2,
  Equal,
  Download,
  UserRound,
  Settings2,
} from "lucide-react";

const SUMMARY_CARDS = [
  {
    title: "What we collect",
    description:
      "Data tied to your account, rides, device, and support interactions — see the full categories below.",
    icon: CreditCard,
  },
  {
    title: "Why we use it",
    description:
      "Mainly to deliver the ride, keep the platform safe, and meet legal obligations.",
    icon: Download,
  },
  {
    title: "Who it's shared with",
    description:
      "Only approved recipients tied to a specific purpose — never a blanket sale of your data.",
    icon: UserRound,
  },
  {
    title: "How long we keep it",
    description:
      "For as long as needed for the purpose it was collected for, per our approved retention rules.",
    icon: Clock,
  },
  {
    title: "Your rights",
    description:
      "Access, correct, delete, restrict, or object to how your data is used — see Your rights below.",
    icon: CheckCircle2,
  },
  {
    title: "Cookies",
    description:
      "A brief overview here — full detail and controls live on Cookies and Cookie settings.",
    icon: Settings2,
  },
];

const DESTINATION_CARDS = [
  {
    title: "Privacy",
    description: "Personal-data notice. You're reading it now.",
    href: "/privacy",
    active: true,
  },
  {
    title: "Terms",
    description: "The operative service-use contract.",
    href: "/terms",
    active: false,
  },
  {
    title: "Cookies",
    description: "Full cookie and tracking-technology inventory.",
    href: "/cookies",
    active: false,
  },
  {
    title: "Cookie settings",
    description: "Where you manage your own preferences.",
    href: "/cookie-settings",
    active: false,
  },
  {
    title: "Regulatory disclosures",
    description: "Market-specific regulatory information.",
    href: "/legal/regulatory",
    active: false,
  },
  {
    title: "Intellectual property",
    description: "Notices and rights relating to Zoiko Rides IP.",
    href: "/legal/intellectual-property",
    active: false,
  },
];

export function PrivacyAtAGlanceSection() {
  return (
    <section id="at-a-glance" className="bg-[#f8f7f5] border-b border-stone-200 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
        {/* Header */}
        <ScrollReveal>
          <div className="max-w-3xl">
            <div className="text-blue-600 text-xs font-semibold font-['Inter'] uppercase leading-5 tracking-wide">
              At a glance
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-[40px] font-bold text-zinc-900 font-['Space_Grotesk'] leading-tight">
              The short version
            </h2>
            <p className="mt-3 text-base text-stone-500 font-['Inter'] leading-relaxed">
              A plain-language summary to help you navigate — it doesn&apos;t replace the full notice below.
            </p>
          </div>
        </ScrollReveal>

        {/* 6 Summary Cards (3x2 Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SUMMARY_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <ScrollReveal key={card.title} delay={idx * 0.04}>
                <div className="h-full p-7 bg-white rounded-2xl border border-stone-200/90 shadow-[0_1px_3px_rgba(0,0,0,0.02)] flex flex-col items-start gap-3">
                  <div className="size-9 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                    <Icon className="size-4" />
                  </div>
                  <h3 className="text-base font-bold text-zinc-900 font-['Space_Grotesk'] pt-1">
                    {card.title}
                  </h3>
                  <p className="text-sm text-stone-500 font-['Inter'] leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Destination Links (4-column grid: 4 on row 1, 2 on row 2) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
          {DESTINATION_CARDS.map((dest, idx) => (
            <ScrollReveal key={dest.title} delay={0.25 + idx * 0.04}>
              <Link
                href={dest.href}
                className={`h-full p-6 rounded-2xl flex flex-col justify-start gap-1.5 transition-all ${
                  dest.active
                    ? "bg-white border-2 border-blue-600 shadow-sm"
                    : "bg-white border border-stone-200 shadow-[0_1px_3px_rgba(0,0,0,0.02)] hover:border-stone-300 hover:shadow-sm"
                }`}
              >
                <div className="text-sm font-bold text-zinc-900 font-['Space_Grotesk']">
                  {dest.title}
                </div>
                <div className="text-xs text-stone-500 font-['Inter'] leading-relaxed">
                  {dest.description}
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        {/* Cross-Reference Authority Disclaimer Note */}
        <ScrollReveal delay={0.45}>
          <p className="text-xs sm:text-sm text-stone-500 font-['Inter'] leading-relaxed max-w-3xl pt-2">
            Each destination above keeps its own authority — this page cross-references them rather than duplicating content that lives, and changes, elsewhere.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
