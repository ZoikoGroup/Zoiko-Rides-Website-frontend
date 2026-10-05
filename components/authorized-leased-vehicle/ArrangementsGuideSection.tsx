

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const ARRANGEMENTS = [
  {
    id: "leased",
    name: "Leased vehicle",
    title: "Leased vehicle",
    subtitle: "Your lease and the vehicle’s paperwork need to line up with ride use.",
    lookForTitle: "What we’ll look for",
    lookForItems: [
      "Evidence you lease and control the vehicle",
      "Registration, inspection and insurance that match",
      "Permission for ride use, where your market requires it",
    ],
    keepInMind:
      "Not every consumer lease allows commercial rides, and not every market accepts leased vehicles. Check your lease terms.",
  },
  {
    id: "employer",
    name: "Employer or organization authorized",
    title: "Employer or organization authorized",
    subtitle: "An organization lets you use its vehicle for driving with Zoiko.",
    lookForTitle: "What we’ll look for",
    lookForItems: [
      "Proof the organization permits this use",
      "Insurance and commercial permissions your market requires",
      "Registration and inspection for the vehicle",
    ],
    keepInMind:
      "If the organization runs a fleet or partners with Zoiko, you’ll go through the fleet path instead.",
  },
  {
    id: "family",
    name: "Family or third-party authorized",
    title: "Family or third-party authorized",
    subtitle: "Someone else owns the vehicle and has given you permission to use it.",
    lookForTitle: "What we’ll look for",
    lookForItems: [
      "Evidence of the owner’s permission",
      "Insurance that covers you driving for rides",
      "Registration and inspection for the vehicle",
    ],
    keepInMind:
      "Private permission on its own doesn’t make a vehicle eligible. All vehicle and insurance requirements still apply.",
  },
  {
    id: "fleet",
    name: "Fleet or company provided",
    title: "Fleet or company provided",
    subtitle: "A fleet or transport company provides and manages the vehicle.",
    lookForTitle: "How it works",
    lookForItems: [
      "The fleet or operator handles vehicle eligibility",
      "Vehicles are assigned through the fleet’s own process",
      "You join through the fleet path, not this one",
    ],
    keepInMind: (
      <span>
        Fleet vehicles aren’t treated as a personal authorization.{" "}
        <Link
          href="/fleets-and-transport-partners"
          className="text-[#2457FF] underline hover:text-blue-700"
        >
          Explore the fleet path
        </Link>
        .
      </span>
    ),
  },
  {
    id: "other",
    name: "Other approved arrangement",
    title: "Other approved arrangement",
    subtitle: "Only arrangements your market recognizes are listed here.",
    lookForTitle: "What we’ll look for",
    lookForItems: [
      "Evidence that matches the approved arrangement",
      "All standard vehicle and insurance requirements",
    ],
    keepInMind:
      "If your arrangement isn’t listed, we can’t treat it as eligible from this page. Onboarding confirms what applies.",
  },
];

export function ArrangementsGuideSection() {
  const [activeTab, setActiveTab] = useState("leased");

  const handleTabClick = (id: string) => {
    setActiveTab(id);
    const element = document.getElementById(`arrangement-${id}`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section className="w-full bg-white py-16 sm:py-20 border-b border-neutral-100">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-10">
        <ScrollReveal>
          <h2 className="text-3xl sm:text-4xl font-semibold font-heading text-[#12131C] leading-tight">
            What each arrangement usually <br />
            involves
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Navigation Sidebar Pills */}
          <div className="lg:col-span-4 flex flex-col gap-2 sticky top-24">
            {ARRANGEMENTS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleTabClick(item.id)}
                  className={`w-full min-h-[48px] px-5 py-3.5 rounded-2xl text-left text-base font-semibold font-sans transition-all duration-200 border ${
                    isActive
                      ? "bg-[#12131C] text-white border-[#12131C] shadow-sm"
                      : "bg-white text-neutral-600 border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50"
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>

          {/* Right Column: Arrangement Cards Stack */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {ARRANGEMENTS.map((item, index) => (
              <ScrollReveal
                key={item.id}
                delay={index * 0.08}
                className="w-full"
              >
                <div
                  id={`arrangement-${item.id}`}
                  className={`w-full p-6 sm:p-8 rounded-3xl border transition-all duration-200 shadow-sm ${
                    activeTab === item.id
                      ? "border-[#2457FF]/40 ring-1 ring-[#2457FF]/20 bg-white"
                      : "border-neutral-200 bg-white hover:border-neutral-300"
                  }`}
                >
                  <div className="space-y-1.5 pb-6 border-b border-neutral-100">
                    <h3 className="text-2xl font-semibold font-heading text-[#12131C]">
                      {item.title}
                    </h3>
                    <p className="text-base font-normal font-sans text-neutral-600">
                      {item.subtitle}
                    </p>
                  </div>

                  <div className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                    {/* What we'll look for / How it works */}
                    <div className="space-y-3">
                      <h4 className="text-base font-semibold font-heading text-[#12131C]">
                        {item.lookForTitle}
                      </h4>
                      <ul className="space-y-2.5">
                        {item.lookForItems.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm font-normal font-sans text-neutral-700 leading-relaxed"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#2457FF] shrink-0 mt-0.5" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Keep in mind Box */}
                    <div className="p-5 bg-[#F8F9FA] rounded-2xl border border-neutral-200/80 space-y-2">
                      <div className="flex items-center gap-2 text-[#12131C]">
                        <AlertCircle className="w-4 h-4 text-[#2457FF]" />
                        <h4 className="text-base font-semibold font-heading">
                          Keep in mind
                        </h4>
                      </div>
                      <div className="text-sm font-normal font-sans text-neutral-600 leading-relaxed">
                        {item.keepInMind}
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
