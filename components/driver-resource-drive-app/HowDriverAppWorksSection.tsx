"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const HOW_IT_WORKS_STEPS = [
  {
    title: "Get ready",
    description:
      "Complete registration, identity verification, driver and vehicle compliance, and readiness checks. Requirements vary by market policy.",
    icon: "/images/driver-resource-driver-app/icon (4).png",
    href: "/driver-requirements",
  },
  {
    title: "Go online",
    description:
      "Manage your availability and location consent. Fresh location and readiness are part of receiving work.",
    icon: "/images/driver-resource-driver-app/icon (5).png",
    href: "#download-driver-app",
  },
  {
    title: "Review ride offers",
    description:
      "Receive time-bounded offers with earning basis and constraints. Eligibility and assignment remain governed by the platform.",
    icon: "/images/driver-resource-driver-app/icon 6.png",
    href: "/earnings-and-payments",
  },
  {
    title: "Pick up & drive",
    description:
      "Use navigation, arrival verification, and the canonical active-trip flow. Safety controls are available throughout.",
    icon: "/images/driver-resource-driver-app/icon 7.png",
    href: "/safety/driver-safety",
  },
  {
    title: "Complete the trip",
    description:
      "Finalize the trip and view your earnings breakdown after completion. Trip history is never silently rewritten.",
    icon: "/images/driver-resource-driver-app/icon 8.png",
    href: "/earnings-and-payments",
  },
  {
    title: "Track payouts",
    description:
      "View ledger-derived payout status and account context. Statements and history remain transparent and auditable.",
    icon: "/images/driver-resource-driver-app/icon 10.png",
    href: "/earnings-and-payments",
  },
];

export function HowDriverAppWorksSection() {
  return (
    <section id="how-it-works" className="bg-[#F8FAFC] py-16 sm:py-24 overflow-hidden border-b border-stone-200/60">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-12">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col items-center text-center gap-3">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-zinc-900 leading-tight">
            How the Driver app works
          </h2>
          <p className="text-slate-600 text-base sm:text-lg font-normal font-sans max-w-2xl">
            The driver journey follows a logical, chronological flow through readiness,
            availability, work, and payout.
          </p>
        </ScrollReveal>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HOW_IT_WORKS_STEPS.map((step, idx) => (
            <ScrollReveal key={step.title} delay={idx * 0.05} className="h-full">
              <div className="h-full p-8 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-200 hover:outline-blue-600 hover:shadow-md transition-all duration-200 flex flex-col justify-between items-start gap-6">
                <div className="flex flex-col gap-4">
                  <div className="size-12 p-2 bg-slate-100 rounded-xl flex items-center justify-center shrink-0">
                    <Image
                      src={step.icon}
                      alt={step.title}
                      width={32}
                      height={32}
                      className="size-8 object-contain"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <h3 className="text-zinc-900 text-xl font-bold font-heading">
                      {step.title}
                    </h3>
                    <p className="text-slate-600 text-base font-normal font-sans leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                <Link
                  href={step.href}
                  className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-700 font-semibold font-sans text-base group"
                >
                  <span>Learn more</span>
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
