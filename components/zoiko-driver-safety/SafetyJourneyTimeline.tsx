import React from "react";
import Link from "next/link";
import { AlertCircle } from "lucide-react";

export default function SafetyJourneyTimeline() {
  const steps = [
    { label: "Before", icon: "1", type: "number", active: false, href: "#readiness" },
    { label: "During a trip", icon: "2", type: "number", active: false, href: "#active-trip-safety" },
    { label: "Emergency", icon: "!", type: "alert", active: true, href: "#emergency-flow" },
    { label: "Report", icon: "3", type: "number", active: false, href: "#report-incident" },
    { label: "Follow-up", icon: "4", type: "number", active: false, href: "#after-reporting" },
  ];

  return (
    <section id="safety-journey" className="bg-[#F5F4F1] w-full flex items-center justify-center px-6 lg:px-20 py-16 scroll-mt-20">
      <div className="max-w-6xl w-full flex flex-col items-start">
        {/* Header */}
        <div className="mb-14 text-left">
          <span className="text-[#6b7280] font-semibold text-xs tracking-widest uppercase mb-3 block">
            THE SAFETY JOURNEY
          </span>
          <h2 className="text-[#111827] text-3xl sm:text-4xl lg:text-[38px] font-bold tracking-tight">
            Before • During • Emergency • Report • Follow-up
          </h2>
        </div>

        {/* Timeline Stepper Container */}
        <div className="w-full relative flex items-center justify-between max-w-5xl mx-auto py-8">
          {/* Connecting Background Line */}
          <div className="absolute top-[42%] left-12 right-12 h-[2px] bg-[#e5e7eb] -translate-y-1/2 z-0 hidden sm:block" />

          {steps.map((step, index) => (
            <Link
              key={index}
              href={step.href}
              className="relative z-10 flex flex-col items-center bg-[#F5F4F1] px-2 group transition-transform hover:-translate-y-0.5"
            >
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center font-medium text-sm shadow-sm transition-all group-hover:scale-105 ${
                  step.active
                    ? "bg-[#fef3c7] text-[#d97706] border border-[#f59e0b]"
                    : "bg-white text-[#2563eb] border border-[#2563eb] group-hover:bg-blue-50"
                }`}
              >
                {step.type === "alert" ? (
                  <AlertCircle className="w-5 h-5 text-[#f59e0b]" />
                ) : (
                  step.icon
                )}
              </div>
              <span className="mt-4 text-[#111827] text-sm font-medium text-center whitespace-nowrap group-hover:text-blue-600 transition-colors">
                {step.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
