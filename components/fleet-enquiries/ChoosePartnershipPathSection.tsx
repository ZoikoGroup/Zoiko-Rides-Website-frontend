"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const PARTNERSHIP_PATHS = [
  {
    id: "fleet-operator",
    title: "Fleet Operator",
    description: "Manage multiple vehicles and drivers.",
  },
  {
    id: "transport-partner",
    title: "Transport Partner",
    description: "Taxi, PHV, or regulated operator.",
  },
  {
    id: "technical-integration",
    title: "Technical Integration",
    description: "Dispatch platform or API integration.",
  },
  {
    id: "not-sure",
    title: "Not Sure",
    description: "We'll help you figure it out.",
  },
];

export function ChoosePartnershipPathSection() {
  const [selectedPath, setSelectedPath] = useState<string>("fleet-operator");

  return (
    <section className="bg-white py-16 sm:py-20 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="mx-auto max-w-[1160px] flex flex-col justify-start items-start gap-8">
          {/* Header */}
          <ScrollReveal className="max-w-[700px]">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#0F172A] leading-tight">
              Choose your partnership path
            </h2>
            <p className="mt-4 text-base font-normal text-[#64748B] font-sans leading-relaxed">
              Select the option that best describes your operation.
            </p>
          </ScrollReveal>

          {/* 4 Cards 2x2 Grid */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-6">
            {PARTNERSHIP_PATHS.map((item, index) => {
              const isSelected = selectedPath === item.id;
              return (
                <ScrollReveal
                  key={item.id}
                  delay={index * 0.08}
                  className="h-full"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedPath(item.id)}
                    className={`w-full h-full bg-white rounded-[20px] p-8 outline outline-2 outline-offset-[-2px] transition-all duration-200 shadow-sm flex flex-col items-center justify-center text-center gap-2 cursor-pointer ${
                      isSelected
                        ? "outline-[#245DFF] bg-blue-50/20 shadow-md"
                        : "outline-[#E2E8F0] hover:outline-[#CBD5E1]"
                    }`}
                  >
                    <h3 className="text-xl font-bold font-heading text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-normal text-[#64748B] font-sans">
                      {item.description}
                    </p>
                  </button>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
