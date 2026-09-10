"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const NEXT_CARDS = [
  {
    badge: "CURRENT",
    isCurrent: true,
    title: "Business overview",
    descriptionLine1: "What Zoiko for Business can",
    descriptionLine2: "include, and who it's for.",
    href: "/business-overview",
  },
  {
    badge: "GET STARTED",
    isCurrent: false,
    title: "Solutions",
    descriptionLine1: "Find the setup that fits your",
    descriptionLine2: "organization's use case.",
    href: "/business/solutions",
  },
  {
    badge: "GET STARTED",
    isCurrent: false,
    title: "How it works",
    descriptionLine1: "The business journey from",
    descriptionLine2: "booking to invoicing.",
    href: "/business/how-it-works",
  },
  {
    badge: "RESOURCES",
    isCurrent: false,
    title: "Pricing",
    descriptionLine1: "Approved plans and what's",
    descriptionLine2: "included.",
    href: "/business-pricing",
  },
  {
    badge: "RESOURCES",
    isCurrent: false,
    title: "Support",
    descriptionLine1: "Business admin help and",
    descriptionLine2: "non-emergency assistance.",
    href: "/business/support",
  },
];

export function WhereToGoNextSection() {
  return (
    <section className="py-20 bg-[#F7F8F9] border-b border-[#E5E7EB]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Section Header */}
          <div className="mb-12">
            <div className="text-xs font-semibold tracking-tight text-[#64748B] font-heading uppercase">
              EXPLORE BUSINESS
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0B1528] font-heading leading-tight">
              Where to go next
            </h2>
          </div>

          {/* 5 Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {NEXT_CARDS.map((card) => (
              <div
                key={card.title}
                className={`p-5 rounded-2xl flex flex-col justify-between items-start gap-2 shadow-xs transition-all duration-200 ${
                  card.isCurrent
                    ? "bg-[#F1F5F9] outline outline-1 outline-offset-[-1px] outline-[#245DFF]"
                    : "bg-white outline outline-1 outline-offset-[-1px] outline-[#E5E7EB] hover:shadow-md"
                }`}
              >
                <div>
                  <div className="text-xs font-bold font-heading tracking-tight text-[#245DFF] mb-2">
                    {card.badge}
                  </div>

                  <h3 className="text-base font-bold text-[#0B1528] font-heading leading-6">
                    {card.title}
                  </h3>

                  <p className="text-xs font-normal text-[#64748B] font-sans leading-5 mt-1">
                    {card.descriptionLine1}
                    <br />
                    {card.descriptionLine2}
                  </p>
                </div>

                {!card.isCurrent && (
                  <div className="pt-2">
                    <Link
                      href={card.href}
                      className="text-xs font-semibold text-[#245DFF] font-heading hover:underline inline-flex items-center"
                    >
                      Explore →
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
