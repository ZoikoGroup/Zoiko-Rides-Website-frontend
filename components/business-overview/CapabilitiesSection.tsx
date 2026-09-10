"use client";


import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface CapabilityCard {
  icon:string;
  badge: "CORE" | "WHERE ENABLED";
  title: string;
  description: string;
}

const CAPABILITIES: CapabilityCard[] = [
  {
    icon: "/images/business-overview/SVG.png",
    badge: "CORE",
    title: "Business ride booking",
    description: "Arrange a ride for an employee or authorized traveler.",
  },
  {
    icon: "/images/business-overview/SVG (1).png",
    badge: "CORE",
    title: "Guest rides",
    description: "Arrange travel for a guest — no app install required to travel.",
  },
  {
    icon: "/images/business-overview/SVG (2).png",
    badge: "CORE",
    title: "Scheduled / recurring transport",
    description: "Plan future or contracted transportation with capacity assurance.",
  },
  {
    icon: "/images/business-overview/SVG (3).png",
    badge: "WHERE ENABLED",
    title: "Users, travelers & delegates",
    description: "Organize who can arrange or take rides for your organization.",
  },
  {
    icon: "/images/business-overview/SVG (4).png",
    badge: "WHERE ENABLED",
    title: "Travel policies & authorization",
    description: "Apply rules for who can book what, when, where and at whose cost.",
  },
  {
    icon: "/images/business-overview/SVG (5).png",
    badge: "WHERE ENABLED",
    title: "Cost allocation & billing entities",
    description: "Attribute travel costs through supported finance structures.",
  },
  {
    icon: "/images/business-overview/SVG (6).png",
    badge: "WHERE ENABLED",
    title: "Business trips & live journeys",
    description: "Give authorized admins purpose-scoped operational visibility.",
  },
  {
    icon: "/images/business-overview/SVG (7).png",
    badge: "WHERE ENABLED",
    title: "Billing, statements & reports",
    description: "Access approved business finance outputs where self-service is live.",
  },
  {
    icon: "/images/business-overview/SVG (8).png",
    badge: "WHERE ENABLED",
    title: "Organization administration",
    description: "Operate within an organization-scoped account and contract context.",
  },
];

export function CapabilitiesSection() {
  return (
    <section className="py-20 bg-[#F7F8F9] border-t border-b border-[#E5E7EB]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Section Header */}
          <div className="mb-12">
            <div className="text-xs font-semibold tracking-tight text-[#64748B] font-heading uppercase">
              CAPABILITIES
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1528] font-heading leading-10">
              What Zoiko for Business includes
            </h2>
            <p className="mt-3 text-base font-normal text-[#64748B] font-sans">
              A capability family for organization-managed travel — availability and self-service maturity
              vary by market and agreement.
            </p>
          </div>

          {/* 9 Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAPABILITIES.map((cap) => {
              
              const isCore = cap.badge === "CORE";
              return (
                <div
                  key={cap.title}
                  className="bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#E5E7EB] p-7 flex flex-col justify-start items-start gap-3 shadow-xs hover:shadow-md transition-all duration-200"
                >
                  {/* Icon */}
                  <div className="w-9 h-9 rounded-xl bg-[#EFF6FF] flex items-center justify-center text-[#245DFF] shrink-0">
                    <img className="w-4.5 h-4.5" src={cap.icon} ></img>
                  </div>

                  {/* Badge */}
                  <div
                    className={`px-2.5 py-0.5 rounded-[999px] inline-flex items-center text-[11px] font-bold font-heading tracking-wide uppercase ${
                      isCore ? "bg-[#EFF6FF] text-[#245DFF]" : "bg-[#FFF7ED] text-[#D97706]"
                    }`}
                  >
                    {cap.badge}
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-[#0B1528] font-heading leading-6">
                    {cap.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm font-normal text-[#64748B] font-sans leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
