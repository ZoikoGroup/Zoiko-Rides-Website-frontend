import React from "react";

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
    <div className="w-full bg-[#0C1323] text-slate-100 p-8 md:p-12 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header Section */}
        <div className="space-y-2">
          <span className="text-amber-500 text-xs font-semibold tracking-widest uppercase">
            Critical Flow
          </span>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
            Emergency / SOS, step by step
          </h1>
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
