"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, MapPin, ShieldCheck,  FileText, Shield, Wrench, FileCheck, Accessibility, IdCard, Pencil, FileCheck2 } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const CHECKLIST_ITEMS = [
  {
    icon: FileText,
    title: "Proof of registration",
    description: "The vehicle’s current registration document.",
    status: "—",
    statusType: "neutral",
  },
  {
    icon: Shield,
    title: "Insurance evidence",
    description: "Coverage that allows you to drive this vehicle for rides.",
    status: "—",
    statusType: "neutral",
  },
  {
    icon: FileCheck,
    title: "Inspection or roadworthiness",
    description: "If your market requires a vehicle inspection.",
    status: "—",
    statusType: "neutral",
  },
  {
    icon: Pencil,
    title: "Lease agreement",
    description: "Shows you lease the vehicle and, where required, that ride use is allowed.",
    status: "—",
    statusType: "neutral",
  },
  {
    icon: Accessibility,
    title: "Vehicle capability details",
    description: "For accessibility or specialist ride types.",
    status: "—",
    statusType: "neutral",
  },
  {
    icon: IdCard,
    title: "Your driver documents",
    description: (
      <span>
        Covered separately in{" "}
        <Link href="/drive-how-driving-works" className="text-[#2457FF] underline hover:text-blue-700">
          driver onboarding
        </Link>
        .
      </span>
    ),
    status: "Separate step",
    statusType: "highlight",
  },
];

export function MarketPrepChecklistSection() {
  const [country, setCountry] = useState("United States");
  const [city, setCity] = useState("Seattle");
  const [relationship, setRelationship] = useState("Leased vehicle");

  return (
    <section id="market-prep" className="w-full bg-[#F8F9FA] py-16 sm:py-20 border-b border-neutral-200">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-10">
        {/* Section Header */}
        <ScrollReveal className="space-y-3">
          <h2 className="text-3xl sm:text-4xl font-semibold font-heading text-[#12131C] leading-tight">
            See what to prepare for your market
          </h2>
          <p className="text-base sm:text-lg font-normal font-sans text-neutral-600 leading-relaxed max-w-2xl">
            Choose your market and how you’re allowed to use the vehicle. We’ll show what to get ready, not a decision.
          </p>
        </ScrollReveal>

        {/* 3-Dropdown Filter Card */}
        <ScrollReveal delay={0.1}>
          <div className="w-full p-6 sm:p-7 bg-white rounded-[20px] border border-neutral-200 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Country */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold font-sans text-[#12131C]">
                Country
              </label>
              <div className="relative">
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full h-12 pl-4 pr-10 bg-white rounded-xl border border-neutral-300 text-base font-medium font-sans text-[#12131C] appearance-none focus:outline-none focus:ring-2 focus:ring-[#2457FF]/30 focus:border-[#2457FF] cursor-pointer"
                >
                  <option value="United States">United States</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Canada">Canada</option>
                </select>
                <ChevronDown className="w-4 h-4 text-[#12131C] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* City or operating area */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold font-sans text-[#12131C]">
                City or operating area
              </label>
              <div className="relative">
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full h-12 pl-4 pr-10 bg-white rounded-xl border border-neutral-300 text-base font-medium font-sans text-[#12131C] appearance-none focus:outline-none focus:ring-2 focus:ring-[#2457FF]/30 focus:border-[#2457FF] cursor-pointer"
                >
                  <option value="Seattle">Seattle</option>
                  <option value="Portland">Portland</option>
                  <option value="Denver">Denver</option>
                  <option value="London">London</option>
                </select>
                <ChevronDown className="w-4 h-4 text-[#12131C] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Vehicle Relationship */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold font-sans text-[#12131C]">
                Your vehicle relationship
              </label>
              <div className="relative">
                <select
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value)}
                  className="w-full h-12 pl-4 pr-10 bg-white rounded-xl border border-neutral-300 text-base font-medium font-sans text-[#12131C] appearance-none focus:outline-none focus:ring-2 focus:ring-[#2457FF]/30 focus:border-[#2457FF] cursor-pointer"
                >
                  <option value="Leased vehicle">Leased vehicle</option>
                  <option value="Employer or organization authorized">Employer or organization authorized</option>
                  <option value="Family or third-party authorized">Family or third-party authorized</option>
                  <option value="Fleet or company provided">Fleet or company provided</option>
                  <option value="Other approved arrangement">Other approved arrangement</option>
                </select>
                <ChevronDown className="w-4 h-4 text-[#12131C] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Preparation Checklist Grid: Left Status + Right Checklist */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Card: Where you stand */}
          <ScrollReveal delay={0.15} className="lg:col-span-4 flex">
            <div className="w-full p-7 bg-zinc-900 text-white rounded-[20px] flex flex-col justify-between gap-8 shadow-md">
              <div className="space-y-6">
                <span className="text-xs font-semibold font-sans uppercase tracking-wider text-blue-300">
                  Where you stand
                </span>

                <div className="w-14 h-14 rounded-2xl bg-white text-[#2457FF] flex items-center justify-center shadow-sm">
                  <MapPin className="w-7 h-7" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-semibold font-heading text-white leading-snug">
                    {city ? `${city} Market` : "Choose your market"}
                  </h3>
                  <p className="text-sm font-normal font-sans text-neutral-300 leading-relaxed">
                    Requirements differ by city, so we’ll show what applies once you pick one. Currently showing preparation for {relationship}.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 text-xs text-neutral-400">
                Zoiko platform onboarding validates all submitted documents.
              </div>
            </div>
          </ScrollReveal>

          {/* Right Card: Your preparation checklist */}
          <ScrollReveal delay={0.2} className="lg:col-span-8 flex">
            <div className="w-full p-7 bg-white rounded-[20px] border border-neutral-200 shadow-sm flex flex-col gap-6">
              {/* Checklist Card Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-neutral-100">
                <h3 className="text-xl sm:text-2xl font-semibold font-heading text-[#12131C]">
                  Your preparation checklist
                </h3>

                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-neutral-100 rounded-full self-start sm:self-auto">
                  <ShieldCheck className="w-4 h-4 text-[#2457FF]" />
                  <span className="text-xs font-semibold font-sans text-neutral-700">
                    Nothing is uploaded here
                  </span>
                </div>
              </div>

              {/* Checklist Items Table */}
              <div className="flex flex-col divide-y divide-neutral-100">
                {CHECKLIST_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-start gap-4 flex-1">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#2457FF] flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex flex-col gap-0.5">
                          <h4 className="text-base font-bold font-sans text-[#12131C]">
                            {item.title}
                          </h4>
                          <p className="text-xs sm:text-sm font-normal font-sans text-neutral-600">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 self-start sm:self-center">
                        {item.statusType === "highlight" ? (
                          <span className="px-3 py-1 bg-blue-50 text-[#2457FF] rounded-full text-xs font-semibold font-sans">
                            {item.status}
                          </span>
                        ) : (
                          <span className="px-3 py-1 bg-neutral-100 text-neutral-600 rounded-full text-xs font-semibold font-sans">
                            {item.status}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Legend */}
              <div className="pt-4 border-t border-neutral-100 flex flex-wrap items-center gap-6 text-xs text-neutral-500 font-sans">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-700 rounded-full font-semibold">
                    Prepare
                  </span>
                  <span>Likely needed</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 bg-amber-50 text-amber-700 rounded-full font-semibold">
                    May be required
                  </span>
                  <span>Onboarding confirms</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 bg-neutral-100 text-neutral-600 rounded-full font-semibold">
                    Not shown
                  </span>
                  <span>Not needed here</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
