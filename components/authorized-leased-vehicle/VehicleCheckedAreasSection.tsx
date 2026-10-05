"use client";

import React from "react";
import { FileText, Shield, ClipboardCheck, Car, Users, LayoutGrid } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface CheckedItem {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

const ROWS: [CheckedItem, CheckedItem][] = [
  // Row 1
  [
    {
      icon: FileText,
      title: "Registration",
      description:
        "Must meet your market’s rules. An authorized or leased arrangement can change which documents you need.",
    },
    {
      icon: Shield,
      title: "Insurance",
      description:
        "Coverage must allow you to drive for rides. Personal policies may not be enough.",
    },
  ],
  // Row 2
  [
    {
      icon: ClipboardCheck,
      title: "Inspection",
      description:
        "Some markets require an inspection. How often depends on local rules.",
    },
    {
      icon: Car,
      title: "Condition and age",
      description:
        "Any published limits on vehicle age or condition apply in your market.",
    },
  ],
  // Row 3
  [
    {
      icon: Users,
      title: "Capacity and capability",
      description:
        "Seats, accessibility features and equipment are recorded and checked.",
    },
    {
      icon: LayoutGrid,
      title: "Ride types",
      description:
        "Some ride types have their own vehicle requirements.",
    },
  ],
];

export function VehicleCheckedAreasSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-[84px] border-b border-neutral-100">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col items-center">
        {/* Centered Heading & Subtitle */}
        <ScrollReveal className="text-center max-w-[620px] flex flex-col items-center gap-3">
          <h2 className="text-3xl sm:text-4xl font-semibold font-heading text-[#12131C] leading-tight">
            What every vehicle is checked for
          </h2>
          <p className="text-base font-normal font-sans text-neutral-600 leading-relaxed text-center">
            Owned, leased or authorized, the same areas apply. <br className="hidden sm:inline" />
            Exact rules come from your market.
          </p>
        </ScrollReveal>

        {/* 2-Column Grid with Horizontal Row Dividers */}
        <div className="w-full max-w-[1160px] mt-8 sm:mt-10 flex flex-col divide-y divide-neutral-200/80">
          {ROWS.map((row, rowIndex) => (
            <ScrollReveal
              key={`row-${rowIndex}`}
              delay={rowIndex * 0.08}
              className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14 items-start"
            >
              {row.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-4">
                    {/* Icon Badge */}
                    <div className="w-12 h-12 rounded-xl bg-blue-50/80 text-[#2457FF] flex items-center justify-center shrink-0 border border-blue-100/50">
                      <Icon className="w-5 h-5 stroke-[1.8]" />
                    </div>

                    {/* Text Block */}
                    <div className="flex flex-col gap-1 max-w-[490px]">
                      <h3 className="text-lg font-semibold font-heading text-[#12131C] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base font-normal font-sans text-neutral-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
