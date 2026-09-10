"use client";

import { Check } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const STEPS = [
  { id: 1, label: "Start", state: "completed" },
  { id: 2, label: "Identity", state: "active" },
  { id: 3, label: "Organization", state: "upcoming" },
  { id: 4, label: "Authority", state: "upcoming" },
  { id: 5, label: "Commercial / legal", state: "upcoming" },
  { id: 6, label: "Review", state: "upcoming" },
  { id: 7, label: "Submit", state: "upcoming" },
  { id: 8, label: "Outcome", state: "upcoming" },
  { id: 9, label: "Setup bridge", state: "upcoming" },
];

export function HowSetupWorksSection() {
  return (
    <section id="how-setup-works" className="py-20 bg-white">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal>
          {/* Header */}
          <div className="mb-12">
            <div className="text-xs font-semibold tracking-tight text-[#64748B] font-heading uppercase">
              HOW SETUP WORKS
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1528] font-heading leading-tight">
              Nine steps, start to outcome
            </h2>
            <p className="mt-2 text-base font-normal text-[#64748B] font-sans max-w-2xl">
              You&apos;ll always know where you are — nothing here happens invisibly.
            </p>
          </div>

          {/* Stepper Horizontal Flow */}
          <div className="overflow-x-auto pb-6">
            <div className="min-w-[900px] flex items-center justify-between">
              {STEPS.map((step, index) => {
                const isCompleted = step.state === "completed";
                const isActive = step.state === "active";
                const isLast = index === STEPS.length - 1;

                return (
                  <div key={step.label} className="flex-1 flex items-center">
                    {/* Step Icon & Label Column */}
                    <div className="flex flex-col items-center gap-2 shrink-0">
                      {isCompleted ? (
                        <div className="w-8 h-8 rounded-2xl bg-[#10B981] flex items-center justify-center text-white shadow-xs">
                          <Check className="w-4 h-4 stroke-[2.5]" />
                        </div>
                      ) : isActive ? (
                        <div className="relative w-8 h-8 rounded-2xl bg-[#245DFF] flex items-center justify-center text-white text-xs font-bold font-heading shadow-[0px_0px_0px_4px_rgba(219,234,254,1)]">
                          {step.id}
                        </div>
                      ) : (
                        <div className="w-8 h-8 rounded-2xl bg-[#F1F5F9] border border-slate-200 flex items-center justify-center text-[#64748B] text-xs font-bold font-heading">
                          {step.id}
                        </div>
                      )}

                      <span
                        className={`text-xs font-semibold font-heading text-center whitespace-nowrap ${
                          isActive
                            ? "text-[#245DFF]"
                            : isCompleted
                            ? "text-[#0B1528]"
                            : "text-[#64748B]"
                        }`}
                      >
                        {step.label}
                      </span>
                    </div>

                    {/* Connecting Line */}
                    {!isLast && (
                      <div className="flex-1 mx-2 mb-6">
                        <div
                          className={`h-0.5 w-full ${
                            isCompleted ? "bg-[#10B981]" : "bg-slate-200"
                          }`}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
