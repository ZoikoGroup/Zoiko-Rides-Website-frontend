"use client";

import Image from "next/image";
import { HelpCircle } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface SupportTopic {
  title: string;
  description: string;
  tags: string[];
  icon?: string;
  useFallbackIcon?: boolean;
}

const SUPPORT_TOPICS: SupportTopic[] = [
  {
    title: "Operations & Jobs",
    description:
      "Job inbox, assignments, capacity, scheduling or non-safety operational issues",
    tags: ["Assignments", "Capacity", "Scheduling"],
    icon: "/images/fleet-and-partner-support/SVG (1).svg",
  },
  {
    title: "Integration & API",
    description:
      "Connector health, webhook delivery, credential scope or certification",
    tags: ["API Issues", "Webhooks", "Certificates"],
    icon: "/images/fleet-and-partner-support/SVG (2).svg",
  },
  {
    title: "Account & Access",
    description:
      "Fleet organization access, user roles, sign-in recovery or tenant",
    tags: ["User Access", "Roles", "Recovery"],
    icon: "/images/fleet-and-partner-support/SVG (3).svg",
  },
  {
    title: "Compliance & Eligibility",
    description:
      "Driver/vehicle registry, licence/insurance, verification or market eligibility",
    tags: ["Documents", "Eligibility", "Verification"],
    icon: "/images/fleet-and-partner-support/SVG (4).svg",
  },
  {
    title: "Settlement & Reconciliation",
    description:
      "Earnings statements, payout references, disputed trips or reconciliation",
    tags: ["Statements", "Payouts", "Disputes"],
    icon: "/images/fleet-and-partner-support/SVG (5).svg",
  },
  {
    title: "Quality, SLA & Appeal",
    description:
      "Quality scores, contractual remediation, allocation consequences or review",
    tags: ["Quality Score", "Appeals", "Remediation"],
    icon: "/images/fleet-and-partner-support/SVG (6).svg",
  },
  {
    title: "Incident & Claims",
    description:
      "Non-emergency incident follow-up or insurance claim coordination",
    tags: ["Incidents", "Claims"],
    icon: "/images/fleet-and-partner-support/SVG (7).svg",
  },
  {
    title: "Other or Unsure",
    description:
      "Partner issue not covered above—our team will help classify and route",
    tags: ["General", "Routing", "Guidance"],
    useFallbackIcon: true,
  },
];

export function SupportTopicsSection() {
  return (
    <section className="bg-[#F8FAFC] py-16 sm:py-20 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-10">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col items-center text-center gap-3">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-zinc-900 leading-tight">
            Choose your support topic
          </h2>
          <p className="text-slate-600 text-base font-normal font-sans max-w-xl">
            Select the domain that best describes your enquiry for direct routing to the
            specialized team.
          </p>
        </ScrollReveal>

        {/* 8 Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SUPPORT_TOPICS.map((topic, idx) => (
            <ScrollReveal key={topic.title} delay={idx * 0.04} className="h-full">
              <div className="h-full p-6 bg-white rounded-3xl outline outline-2 outline-offset-[-2px] outline-stone-200 hover:outline-blue-600 hover:shadow-lg transition-all duration-200 flex flex-col justify-between gap-5 group cursor-pointer">
                <div className="flex flex-col gap-4">
                  {/* Category Tags */}
                  <div className="flex flex-wrap gap-1.5 min-h-6">
                    {topic.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 bg-slate-100 rounded-md text-slate-700 text-xs font-sans font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Icon & Details */}
                  <div className="flex items-start gap-3.5">
                    <div className="size-10 p-2.5 bg-blue-50 rounded-xl flex items-center justify-center shrink-0 text-blue-600 group-hover:scale-105 transition-transform">
                      {topic.icon ? (
                        <Image
                          src={topic.icon}
                          alt={topic.title}
                          width={20}
                          height={20}
                          className="size-5 object-contain"
                        />
                      ) : (
                        <HelpCircle className="size-5 text-blue-600" />
                      )}
                    </div>

                    <div className="flex-1 flex flex-col gap-1.5">
                      <h3 className="text-zinc-900 text-lg font-bold font-heading group-hover:text-blue-600 transition-colors">
                        {topic.title}
                      </h3>
                      <p className="text-slate-600 text-sm font-normal font-sans leading-relaxed">
                        {topic.description}
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
