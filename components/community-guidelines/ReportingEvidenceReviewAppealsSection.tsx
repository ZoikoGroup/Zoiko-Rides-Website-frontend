"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const steps = [
  {
    number: 1,
    title: "Report / signal",
    description: "A report is filed, or a system signal is detected.",
    color: "#2457ff",
  },
  {
    number: 2,
    title: "Triage",
    description: "The report or signal is checked and routed appropriately.",
    color: "#2457ff",
  },
  {
    number: 3,
    title: "Review / investigation",
    description: "A person examines the evidence relevant to the case.",
    color: "#2457ff",
  },
  {
    number: 4,
    title: "Interim action, if approved",
    description:
      "A temporary measure may apply while review continues — clearly marked as interim, not a final finding.",
    color: "#ffb15c",
  },
  {
    number: 5,
    title: "Outcome",
    description: "A decision is reached, with a stated basis.",
    color: "#ff5e1a",
  },
  {
    number: 6,
    title: "Appeal / human review",
    description: "An eligible outcome can be appealed and reviewed by a person.",
    color: "#2457ff",
  },
  {
    number: 7,
    title: "Correction",
    description: "Where warranted, the record is corrected — not silently rewritten.",
    color: "#2457ff",
  },
];

export default function ReportingEvidenceReviewAppealsSection() {
  return (
    <section id="reporting-evidence-review" className="w-full bg-white py-16 sm:py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-12 px-6 sm:px-10 lg:px-[140px]">
        <div className="flex max-w-[760px] flex-col items-start gap-3">
          <span className="font-['Inter'] text-[13px] font-semibold uppercase tracking-[0.78px] text-[#2457ff]">
            Reporting, Evidence &amp; Appeals
          </span>
          <h2 className="font-['Space_Grotesk'] text-[28px] font-bold leading-[32.2px] tracking-[-0.28px] text-[#12131c] sm:text-4xl sm:leading-tight sm:tracking-[-0.4px] md:text-[40px] md:leading-[46px]">
            A governed path from report to correction
          </h2>
          <p className="font-['Inter'] text-[16.5px] leading-[25.58px] text-[#5a5c6b]">
            Interim action, final outcome and appeal are always kept visibly
            distinct — and serious safety adjudication or a permanent driver
            deactivation is never an autonomous AI decision.
          </p>
        </div>

        <div className="relative w-full pl-9">
          <div className="absolute top-[13px] bottom-[13px] left-[11px] w-0.5 bg-[#e4e2dc]" />
          <div className="flex w-full flex-col items-start gap-8">
            {steps.map((step) => (
              <div key={step.number} className="relative w-full">
                <div
                  className="absolute -left-9 top-0 flex size-[27px] items-center justify-center rounded-xl border-4 border-white shadow-[0px_0px_0px_1px_#e4e2dc]"
                  style={{ backgroundColor: step.color }}
                >
                  <span className="font-['Space_Grotesk'] text-xs font-bold text-white">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-['Space_Grotesk'] text-base font-bold tracking-[-0.16px] text-[#12131c]">
                  {step.title}
                </h3>
                <p className="pt-0.5 font-['Inter'] text-[14.5px] leading-[22.48px] text-[#5a5c6b]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
