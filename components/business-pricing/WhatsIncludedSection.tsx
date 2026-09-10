"use client";

import Image from "next/image";
import {
  Clock,
  CreditCard,
  UserRound,
  CircleCheck,
  CirclePlus,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface IncludedCapability {
  icon: LucideIcon | string;
  title: string;
  description: string;
  badge: string;
  badgeType: "core" | "warning";
}

const INCLUDED_CAPABILITIES: IncludedCapability[] = [
  {
    icon: Clock,
    title: "Employee & admin rides",
    description: "Organization-scoped booking for travelers and administrators.",
    badge: "Core capability",
    badgeType: "core",
  },
  {
    icon: "/images/business-overview/SVG (1).png",
    title: "Guest rides",
    description: "Arrange travel for people outside your organization account.",
    badge: "Market dependent",
    badgeType: "warning",
  },
  {
    icon: CreditCard,
    title: "Scheduled / recurring transport",
    description: "Planned travel, subject to market, product and capacity.",
    badge: "Capacity dependent",
    badgeType: "warning",
  },
  {
    icon: UserRound,
    title: "Users, travelers & delegates",
    description: "Role-based access — not unlimited users by default.",
    badge: "Role capability",
    badgeType: "core",
  },
  {
    icon: CircleCheck,
    title: "Travel policies & approvals",
    description: "Policy capability — not every template or workflow is assumed.",
    badge: "Policy capability",
    badgeType: "core",
  },
  {
    icon: CreditCard,
    title: "Cost centers & billing entities",
    description: "Capability and maturity vary; self-service isn't assumed.",
    badge: "Maturity dependent",
    badgeType: "warning",
  },
  {
    icon: CirclePlus,
    title: "Trip & journey visibility",
    description: "Role-scoped admin visibility — precise history stays access-controlled.",
    badge: "Role-scoped",
    badgeType: "core",
  },
  {
    icon: "/images/business-overview/SVG (8).png",
    title: "Statements & reports",
    description: "Self-service or manual delivery, depending on current maturity.",
    badge: "Maturity dependent",
    badgeType: "warning",
  },
  {
    icon: TriangleAlert,
    title: "Safety & accessibility",
    description: "Baseline, governed capability — never an upsell.",
    badge: "Always included",
    badgeType: "core",
  },
];

export function WhatsIncludedSection() {
  return (
    <section className="py-20 bg-[#F7F8F9] border-t border-b border-[#E5E7EB]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Header */}
          <div className="mb-12">
            <div className="text-xs font-semibold tracking-tight text-[#64748B] font-heading uppercase">
              WHAT&apos;S INCLUDED
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1528] font-heading leading-tight">
              Capabilities, not checkmarks
            </h2>
            <p className="mt-2 text-base font-normal text-[#64748B] font-sans max-w-3xl">
              These are capability categories, not a guarantee every feature is enabled for your
              organization today.
            </p>
          </div>

          {/* 9 Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INCLUDED_CAPABILITIES.map((item) => {
              const isCore = item.badgeType === "core";
              const isStringIcon = typeof item.icon === "string";
              const LucideComp = !isStringIcon ? (item.icon as LucideIcon) : null;

              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#E5E7EB] p-6 flex flex-col justify-between items-start gap-4 shadow-xs hover:shadow-md transition-all duration-200"
                >
                  <div className="flex flex-col justify-start items-start gap-2.5">
                    <div className="flex items-center gap-2.5">
                      {/* Conditional Icon Rendering */}
                      {isStringIcon ? (
                        <Image
                          src={item.icon as string}
                          alt=""
                          width={16}
                          height={16}
                          className="w-4 h-4 object-contain shrink-0"
                        />
                      ) : (
                        LucideComp && <LucideComp className="w-4 h-4 text-[#245DFF] shrink-0" />
                      )}

                      <h3 className="text-sm font-bold text-[#0B1528] font-heading leading-5">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-xs font-normal text-[#64748B] font-sans leading-5">
                      {item.description}
                    </p>
                  </div>

                  <div
                    className={`px-3 py-1 rounded-[999px] inline-flex items-center text-xs font-bold font-heading tracking-tight ${
                      isCore ? "bg-[#EFF6FF] text-[#245DFF]" : "bg-[#FFF7ED] text-[#D97706]"
                    }`}
                  >
                    {item.badge}
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}