import React from "react";
import Link from "next/link";
import { PhoneCall, AlertTriangle } from "lucide-react";

interface Step {
  number: number;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    number: 1,
    title: "Trigger",
    description: "A large, accessible Emergency / SOS action.",
  },
  {
    number: 2,
    title: "Context",
    description:
      "Minimal safe trip/market context — no delay-causing data entry.",
  },
  {
    number: 3,
    title: "Acknowledgement",
    description:
      "Shown received only when the backend confirms — never a fake success.",
  },
  {
    number: 4,
    title: "Escalation",
    description: "The approved local process/instructions for your market.",
  },
  {
    number: 5,
    title: "Status",
    description:
      "A safe next instruction — never internal queue or responder detail.",
  },
  {
    number: 6,
    title: "Preservation",
    description:
      "Relevant incident context may be preserved, governed separately.",
  },
];

export default function EmergencyFlow() {
  return (
    <div id="emergency-flow" className="w-full bg-[#0C1323] text-slate-100 p-8 md:p-12 lg:p-16 font-sans scroll-mt-20">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="text-amber-500 text-xs font-semibold tracking-widest uppercase">
              Critical Flow
            </span>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
              Emergency / SOS, step by step
            </h1>
          </div>

          {/* Direct Emergency Contact Link */}
          <div className="flex items-center gap-3">
            <a
              href="tel:911"
              className="inline-flex items-center gap-2 rounded-full bg-[#DC2626] hover:bg-[#B91C1C] px-5 py-2.5 text-sm font-bold text-white shadow-lg transition-colors"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Call Local Emergency (911)</span>
            </a>
            <Link
              href="/rider-safety"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800/60 hover:bg-slate-700 px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-200 transition-colors"
            >
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>Safety center</span>
            </Link>
          </div>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-[#1B1D2BE0] border border-[#2A2C3A] rounded-xl p-6 flex flex-col justify-between transition-colors duration-200 hover:border-slate-700"
            >
              <div className="space-y-4">
                {/* Badge Number */}
                <div className="w-8 h-8 rounded-full bg-[#FFB10026] text-[#FFB100] flex items-center justify-center font-bold text-sm border border-amber-500/20">
                  {step.number}
                </div>

                {/* Title & Description */}
                <div className="space-y-1">
                  <h3 className="text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Callout Box */}
        <div className="bg-[#FFB1001A] border border-[#FFB1004D] rounded-xl p-5 text-sm text-[#F0C978] leading-relaxed">
          <span className="text-[#F0C978] font-semibold">
            If something&apos;s degraded:{" "}
          </span>
          no network means an approved offline fallback, never a pretended
          receipt. If location isn&apos;t available, the emergency route stays
          usable with reduced context — it&apos;s never blocked.
        </div>
      </div>
    </div>
  );
}
