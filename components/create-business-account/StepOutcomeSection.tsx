"use client";

import { Check, Clock, CircleAlert, CircleMinus, Crosshair, TriangleAlert, type LucideIcon } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface OutcomeState {
  title: string;
  description: string;
  icon: LucideIcon;
  colorType: "green" | "orange" | "slate";
}

const OUTCOMES: OutcomeState[] = [
  {
    title: "Active",
    description: "Your account is set up — continue to authorized setup.",
    icon: Check,
    colorType: "green",
  },
  {
    title: "Pending review",
    description: "We're confirming a few details before activation.",
    icon: Clock,
    colorType: "orange",
  },
  {
    title: "More information required",
    description: "One more detail is needed before we can continue.",
    icon: CircleAlert,
    colorType: "orange",
  },
  {
    title: "Possible duplicate",
    description: "An organization like this may already exist — we'll help resolve it safely.",
    icon: CircleMinus,
    colorType: "slate",
  },
  {
    title: "Market not yet supported",
    description: "We'll say so clearly, with a way to be notified.",
    icon: Crosshair,
    colorType: "slate",
  },
  {
    title: "Couldn't complete setup",
    description: "Something went wrong — we'll check before you try again.",
    icon: TriangleAlert,
    colorType: "slate",
  },
];

export function StepOutcomeSection() {
  return (
    <section id="step-outcome" className="py-20 bg-[#F8FAFC] border-t border-b border-[#E5E7EB]">
      <div className="mx-auto max-w-7xl px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal>
          {/* Header */}
          <div className="mb-12">
            <div className="text-xs font-semibold tracking-tight text-[#64748B] font-heading uppercase">
              STEP 8 · OUTCOME
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1528] font-heading leading-tight">
              What you might see next
            </h2>
            <p className="mt-2 text-base font-normal text-[#64748B] font-sans max-w-3xl">
              The actual result depends on your organization and market — here&apos;s the full range
              of possible outcomes.
            </p>
          </div>

          {/* 6 Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {OUTCOMES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#E5E7EB] p-6 flex flex-col justify-between items-start gap-3 shadow-xs hover:shadow-md transition-all duration-200"
                >
                  <div className="flex flex-col gap-2.5">
                    <span className="text-[10px] font-bold font-heading text-[#64748B] uppercase tracking-tight">
                      EXAMPLE STATE
                    </span>

                    {/* Circular Icon Container */}
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                        item.colorType === "green"
                          ? "bg-[#E6F9F6] text-[#10B981]"
                          : item.colorType === "orange"
                          ? "bg-[#FEF3C7] text-[#D97706]"
                          : "bg-[#F1F5F9] text-[#64748B]"
                      }`}
                    >
                      <Icon className="w-4 h-4 stroke-[2.2]" />
                    </div>

                    <h3 className="text-sm font-bold text-[#0B1528] font-heading leading-5 pt-1">
                      {item.title}
                    </h3>

                    <p className="text-xs font-normal text-[#64748B] font-sans leading-relaxed">
                      {item.description}
                    </p>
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
