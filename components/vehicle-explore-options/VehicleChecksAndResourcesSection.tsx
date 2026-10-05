"use client";

import React from "react";
import Link from "next/link";
import {
  FileText,
  ShieldCheck,
  ClipboardCheck,
  Sparkles,
  Users,
  Accessibility,
  ArrowRight,
  Car,
  Compass,
  MapPin,
  CarFront,
  Menu,
  SquareMenu,
  Crosshair,
} from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const VEHICLE_CHECKS = [
  {
    icon: FileText,
    title: "Registration",
    description: "Must be current in the market where you plan to drive.",
  },
  {
    icon: ShieldCheck,
    title: "Insurance",
    description: "Required coverage is checked during onboarding.",
  },
  {
    icon: ClipboardCheck,
    title: "Inspection",
    description: "Must meet your market's inspection standard.",
  },
  {
    icon: CarFront,
    title: "Condition",
    description: "Clean, roadworthy, with all safety features working.",
  },
  {
    icon: Users,
    title: "Passenger capacity",
    description: "Seats and doors must meet requirements for the ride type.",
  },
  {
    icon: Accessibility,
    title: "Accessibility features",
    description: "Each capability is recorded and checked on its own.",
  },
];

const RESOURCE_LINKS = [
  {
    icon: SquareMenu,
    title: "Vehicle requirements",
    description: "See the full rules for vehicles in each market.",
    href: "/vehicle-requirements",
  },
  {
    icon: Crosshair,
    title: "Driving with Zoiko",
    description: "Learn about onboarding, earnings and what to expect.",
    href: "/drive-how-driving-works",
  },
  {
    icon: MapPin,
    title: "Where we operate",
    description: "See published markets and ride options across regions.",
    href: "/locations",
  },
];

export function VehicleChecksAndResourcesSection() {
  return (
    <section className="w-full bg-[#12131C] py-20 lg:py-24 text-white">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-16 lg:gap-20">
        {/* ================= PART 1: ANY VEHICLE YOU DRIVE WILL BE CHECKED ================= */}
        <div className="flex flex-col gap-10">
          <ScrollReveal className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-semibold font-heading text-white leading-tight">
              Any vehicle you drive will be <br />
              checked
            </h2>
            <p className="max-w-md text-base font-normal font-sans text-neutral-300 leading-relaxed">
              Whether it’s yours or a fleet’s. Exact rules depend on your market, and we check them during onboarding.
            </p>
          </ScrollReveal>

          {/* 6 Checks Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VEHICLE_CHECKS.map((check, index) => {
              const Icon = check.icon;
              return (
                <ScrollReveal
                  key={check.title}
                  delay={0.08 * (index + 1)}
                  className="p-6 bg-white/[0.04] rounded-2xl border border-white/10 hover:border-white/20 transition-all flex flex-col gap-4 backdrop-blur-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/10 text-blue-400 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-semibold font-heading text-white">
                      {check.title}
                    </h3>
                    <p className="text-sm font-normal font-sans text-neutral-400 leading-relaxed">
                      {check.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/10" />

        {/* ================= PART 2: NOT THE RIGHT FIT RIGHT NOW? ================= */}
        <div className="flex flex-col gap-10">
          <ScrollReveal className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-semibold font-heading text-white leading-tight">
              Not the right fit right <br />
              now?
            </h2>
            <p className="max-w-md text-base font-normal font-sans text-neutral-300 leading-relaxed md:pt-2">
              Explore other ways to learn about driving or find supported markets.
            </p>
          </ScrollReveal>

          {/* 3 Fallback Resources Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RESOURCE_LINKS.map((resource, index) => {
              const Icon = resource.icon;
              return (
                <ScrollReveal key={resource.title} delay={0.1 * (index + 1)}>
                  <Link
                    href={resource.href}
                    className="group p-6 bg-white/[0.04] hover:bg-white/[0.08] rounded-2xl border border-white/10 hover:border-[#2457FF]/60 transition-all flex flex-col justify-between gap-6 h-full backdrop-blur-sm"
                  >
                    <div className="space-y-4">
                      <div className="w-10 h-10 rounded-xl bg-white/10 text-blue-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="space-y-1.5">
                        <h3 className="text-lg font-semibold font-heading text-white group-hover:text-blue-400 transition-colors flex items-center justify-between">
                          <span>{resource.title}</span>
                          <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                        </h3>
                        <p className="text-sm font-normal font-sans text-neutral-400 leading-relaxed">
                          {resource.description}
                        </p>
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
